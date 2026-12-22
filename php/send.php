<?php
/**
 * Villa Episkopos Seaside — contact form handler
 *
 * Protections:
 *  - never shows PHP errors to visitors, hides the PHP version
 *  - POST only, small request size, same-site Origin check (blocks posting from other sites)
 *  - honeypot field + minimum fill time (stops simple bots)
 *  - per-IP rate limit + daily global cap (protects the Gmail account from being blocked);
 *    a slot is reserved under a file lock BEFORE sending, so parallel requests can't slip past it
 *  - server-side validation of every field, incl. the privacy consent
 *  - SMTP settings live in a separate config file (ideally OUTSIDE public_html)
 *  - errors are logged, never shown; redirects only go to this site's own pages
 */

declare(strict_types=1);

ini_set('display_errors', '0');
ini_set('log_errors', '1');
error_reporting(E_ALL);
header_remove('X-Powered-By');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require __DIR__ . '/../vendor/autoload.php';

// ------------------------------------------------------------------ settings
const MAX_BODY_BYTES   = 20000;   // whole request
const MIN_FILL_SECONDS = 3;       // a person needs longer than this to fill the form
const PER_IP_WINDOW    = 600;     // 10 minutes
const PER_IP_MAX       = 3;       // max messages per visitor per 10 minutes
const PER_IP_DAY_MAX   = 6;       // max messages per visitor per 24 hours
const GLOBAL_DAY_MAX   = 60;      // max messages per day for the whole site
const BEHIND_CLOUDFLARE = false;  // set to true only if the domain is proxied through Cloudflare

// Work out where the site lives (domain root, or a subfolder such as /Public on XAMPP),
// so redirects always land on this site's own pages.
$base = str_replace('\\', '/', dirname(dirname($_SERVER['SCRIPT_NAME'] ?? '/php/send.php')));
$base = rtrim((string)preg_replace('~[^A-Za-z0-9/_.\-]~', '', $base), '/');   // only safe path characters
if ($base !== '' && $base[0] !== '/') {
    $base = '';
}

// Page language: Greek lives at the site root, every other language in its own folder (/en/, /de/ ...)
const LANGS = ['gr', 'en', 'sq', 'bg', 'ru', 'he', 'de'];
$lang     = in_array($_POST['lang'] ?? '', LANGS, true) ? $_POST['lang'] : 'gr';
$folder   = $lang === 'gr' ? '' : '/' . $lang;
$contact  = $base . $folder . '/contact.html';
$thankyou = $base . $folder . '/thank-you.html';

function go(string $url): void
{
    header('Location: ' . $url, true, 303);
    exit;
}
function fail(string $contact, string $code): void
{
    go($contact . '?error=' . rawurlencode($code) . '#contact-Form');
}

// ------------------------------------------------------------------ basic request checks
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    http_response_code(405);
    header('Allow: POST');
    exit;
}
if ((int)($_SERVER['CONTENT_LENGTH'] ?? 0) > MAX_BODY_BYTES) {
    fail($contact, 'invalid');
}
// Browsers send Origin on POST; if it's another website, someone is posting from elsewhere
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && $origin !== 'null') {
    $originHost = strtolower((string)parse_url($origin, PHP_URL_HOST));
    $ownHost    = strtolower((string)preg_replace('/:\d+$/', '', $_SERVER['HTTP_HOST'] ?? ''));
    if ($originHost === '' || $originHost !== $ownHost) {
        http_response_code(403);
        exit;
    }
}

// ------------------------------------------------------------------ bot traps
// 1) honeypot: a hidden field that real visitors never see or fill
if (trim((string)($_POST['website'] ?? '')) !== '') {
    go($thankyou); // pretend success so the bot learns nothing
}
// 2) time trap: the page's script sends how many seconds the form was open.
//    It is a duration, not a clock time, so a visitor whose clock is wrong is not rejected.
$openFor = $_POST['form_secs'] ?? '';
if (!is_string($openFor) || !ctype_digit($openFor) || (int)$openFor < MIN_FILL_SECONDS) {
    fail($contact, 'invalid');
}

// ------------------------------------------------------------------ validation
// Unicode-safe length/cut that work even if the server lacks the mbstring extension
function ulen(string $v): int
{
    return function_exists('mb_strlen') ? mb_strlen($v, 'UTF-8') : (int)preg_match_all('/./us', $v);
}
function ucut(string $v, int $max): string
{
    if (function_exists('mb_substr')) {
        return mb_substr($v, 0, $max, 'UTF-8');
    }
    return preg_match('/^.{0,' . $max . '}/us', $v, $m) ? $m[0] : '';
}
function clean(string $v, int $max): string
{
    if (!preg_match('//u', $v)) {                       // reject invalid UTF-8 outright
        return '';
    }
    $v = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $v) ?? '';   // control characters (keeps \n, \t)
    $v = trim(strip_tags($v));
    return ucut($v, $max);
}
$name    = clean((string)($_POST['name'] ?? ''), 100);
$phone   = clean((string)($_POST['phone'] ?? ''), 30);
$email   = clean((string)($_POST['email'] ?? ''), 254);
$message = clean((string)($_POST['message'] ?? ''), 3000);
$consent = ($_POST['gdpr'] ?? '') === 'yes';

$name = preg_replace('/\s+/u', ' ', $name) ?? '';      // also removes any line breaks
if (ulen($name) < 2)                                               fail($contact, 'name');
if (!preg_match('/^\+?[0-9\s().\-]{6,25}$/', $phone))              fail($contact, 'phone');
if (!filter_var($email, FILTER_VALIDATE_EMAIL))                    fail($contact, 'email');
if (!$consent)                                                     fail($contact, 'consent');
if (preg_match_all('~https?://|www\.~i', $message) > 3)            fail($contact, 'invalid'); // link spam

// ------------------------------------------------------------------ rate limiting (file based, no database needed)
function storeDir(): ?string
{
    foreach ([sys_get_temp_dir() . '/episkopos_form', __DIR__ . '/.ratelimit'] as $d) {
        if ((is_dir($d) || @mkdir($d, 0700, true)) && is_writable($d)) {
            return $d;
        }
    }
    return null;
}
function hits(string $file, int $window): array
{
    $now  = time();
    $list = is_file($file) ? (json_decode((string)@file_get_contents($file), true) ?: []) : [];
    return array_values(array_filter($list, fn($t) => is_int($t) && $t > $now - $window));
}
// Runs $job while holding an exclusive lock, so two requests can never read and write the counters
// at the same time. Returns null if the lock file can't be used.
function locked(string $store, callable $job): ?bool
{
    $lock = @fopen($store . '/.lock', 'c');
    if ($lock === false) {
        return null;
    }
    if (!flock($lock, LOCK_EX)) {
        fclose($lock);
        return null;
    }
    try {
        return $job();
    } finally {
        flock($lock, LOCK_UN);
        fclose($lock);
    }
}
// Counts this message BEFORE it is sent. false = a limit is reached.
function reserveSlot(string $store, string $ipFile, string $allFile, int $stamp): ?bool
{
    return locked($store, function () use ($ipFile, $allFile, $stamp): bool {
        $ipHits  = hits($ipFile, 86400);
        $allHits = hits($allFile, 86400);
        $recent  = array_filter($ipHits, fn($t) => $t > $stamp - PER_IP_WINDOW);
        if (count($recent) >= PER_IP_MAX || count($ipHits) >= PER_IP_DAY_MAX || count($allHits) >= GLOBAL_DAY_MAX) {
            return false;
        }
        $ipHits[]  = $stamp;
        $allHits[] = $stamp;
        @file_put_contents($ipFile, json_encode($ipHits));
        @file_put_contents($allFile, json_encode($allHits));
        return true;
    });
}
// Gives the slot back when the message could not be sent, so a guest can try again.
function releaseSlot(string $store, string $ipFile, string $allFile, int $stamp): void
{
    locked($store, function () use ($ipFile, $allFile, $stamp): bool {
        foreach ([$ipFile, $allFile] as $file) {
            $list = hits($file, 86400);
            $i    = array_search($stamp, $list, true);
            if ($i !== false) {
                unset($list[$i]);
                @file_put_contents($file, json_encode(array_values($list)));
            }
        }
        return true;
    });
}
// Visitor IP. Only trust the CF-Connecting-IP header when the site really sits behind Cloudflare
// (set BEHIND_CLOUDFLARE to true then) — otherwise anyone could fake it to dodge the limit.
$ip = $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0';
if (BEHIND_CLOUDFLARE && filter_var($_SERVER['HTTP_CF_CONNECTING_IP'] ?? '', FILTER_VALIDATE_IP)) {
    $ip = $_SERVER['HTTP_CF_CONNECTING_IP'];
}

// ------------------------------------------------------------------ mail settings
// Looked up in this order; the first one that exists is used.
$configFiles = [
    dirname(__DIR__, 2) . '/episkopos-mail-config.php',   // best: one level above public_html (not reachable from the web)
    __DIR__ . '/episkopos-mail-config.php',               // inside php/ (blocked from the web by .htaccess)
    __DIR__ . '/mail-config.php',
];
$config = null;
foreach ($configFiles as $f) {
    if (is_file($f)) {
        $config = require $f;
        break;
    }
}
if (!is_array($config) || empty($config['username']) || empty($config['password'])) {
    error_log('[episkopos] mail config missing');
    fail($contact, 'send');
}

// ------------------------------------------------------------------ reserve a slot, then send
$store   = storeDir();
$stamp   = time();
$ipFile  = $store . '/ip_' . hash('sha256', $ip . __FILE__) . '.json';
$allFile = $store . '/all_' . date('Ymd') . '.json';
$reserved = $store !== null ? reserveSlot($store, $ipFile, $allFile, $stamp) : null;
if ($reserved === false) {
    fail($contact, 'rate');
}
if ($reserved === null) {
    error_log('[episkopos] rate-limit storage not writable');
}

$mail = new PHPMailer(true);
try {
    $mail->isSMTP();
    $mail->Host       = $config['host'] ?? 'smtp.gmail.com';
    $mail->SMTPAuth   = true;
    $mail->Username   = $config['username'];
    $mail->Password   = $config['password'];
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port       = (int)($config['port'] ?? 587);
    $mail->CharSet    = 'UTF-8';
    $mail->Timeout    = 15;

    $mail->setFrom($config['from'] ?? $config['username'], 'Villa Episkopos');
    $mail->addAddress($config['to'] ?? $config['username']);
    $mail->addReplyTo($email, $name);   // "Reply" in Gmail answers the guest directly
    $mail->isHTML(false);
    $mail->Subject = 'Νέο μήνυμα από την VILLA EPISKOPOS SEASIDE — ' . $name;
    $mail->Body    = "Ονοματεπώνυμο: $name\n"
                   . "Τηλέφωνο: $phone\n"
                   . "Email: $email\n"
                   . "Γλώσσα σελίδας: " . strtoupper($lang) . "\n\n"
                   . "Μήνυμα:\n" . ($message !== '' ? $message : '—') . "\n";

    $mail->send();

    go($thankyou);
} catch (Exception $e) {
    error_log('[episkopos] mail error: ' . $mail->ErrorInfo);   // server log only, never shown to the visitor
    if ($reserved === true) {
        releaseSlot($store, $ipFile, $allFile, $stamp);
    }
    fail($contact, 'send');
}
