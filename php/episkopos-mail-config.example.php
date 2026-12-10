<?php
// TEMPLATE — copy this file to episkopos-mail-config.php and fill in the real values.
// The real file is listed in .gitignore and must never be committed to Git.
// On the server, the best place for the real file is one folder ABOVE public_html.
return [
    'host'     => 'smtp.gmail.com',
    'port'     => 587,
    'username' => 'your-address@gmail.com',
    'password' => '',   // put the Gmail App Password here (not the account password)
    'from'     => 'your-address@gmail.com',
    'to'       => 'your-address@gmail.com',
];
