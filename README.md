# Villa Episkopos Seaside — Website

**Live site:** https://villaepiskoposseaside.com

A multilingual website for a holiday villa in Episkopos, Lefkada (Greece), built for a client.
Guests can browse the villa, explore nearby beaches and sights on interactive maps, and send a booking enquiry through a secure contact form.

## Features

- **7 languages** — Greek (default), English, German, Bulgarian, Russian, Albanian and Hebrew (right-to-left layout), linked with `hreflang` tags
- **Pages** — home, villa (photo gallery with lightbox), beaches, Lefkada guide, contact, privacy and cookie policies
- **Interactive maps** — Leaflet + OpenStreetMap on the beaches and Lefkada pages
- **Contact form** — PHP + PHPMailer, sent through Gmail SMTP
- **GDPR** — Cookiebot consent banner; Google Analytics only loads after the visitor accepts statistics cookies
- **SEO** — sitemap, `robots.txt`, schema.org structured data, Open Graph tags
- **Performance** — WebP images, responsive `srcset`, lazy loading, preloaded hero image, browser caching rules

## Security

**Contact form (`php/send.php`)**
- Honeypot field and minimum fill time to stop bots
- Rate limiting per visitor and per day, so spam can't get the Gmail account blocked
- Same-origin check, so other sites can't post to the form
- Server-side validation of every field, including GDPR consent
- Errors are logged on the server, never shown to visitors
- SMTP credentials live in a separate config file that is **not** in this repository

**Server (`.htaccess`)**
- HTTPS forced, with HSTS
- Content Security Policy, clickjacking protection and other security headers
- Blocks web access to `vendor/`, config files, hidden files and backups. `send.php` is the only PHP file that can run

## Tech stack

HTML5 · CSS3 · vanilla JavaScript · PHP · PHPMailer (Composer) · Leaflet · Apache

## Run it locally

1. Install the PHP dependencies:
   ```bash
   composer install
   ```
2. Create the mail config from the template and fill in a Gmail address and a Gmail App Password:
   ```bash
   cp php/episkopos-mail-config.example.php php/episkopos-mail-config.php
   ```
3. Serve the folder with Apache (for example XAMPP) with `mod_rewrite` and `mod_headers` enabled.

## Project structure

```
├── index.html, villa.html, beaches.html, lefkada.html, contact.html, ...   Greek pages
├── en/  de/  bg/  ru/  sq/  he/                                             other languages
├── assets/
│   ├── css/style.css
│   ├── js/main.js
│   ├── img/                                                                 WebP photos
│   └── vendor/leaflet/
├── php/
│   ├── send.php                                                             contact form handler
│   └── episkopos-mail-config.example.php                                    config template
├── .htaccess                                                                server & security rules
├── sitemap.xml, robots.txt
└── composer.json
```

---
Photos and content © Villa Episkopos Seaside.
