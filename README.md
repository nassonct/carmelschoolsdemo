# Carmel Pre and Primary School — Website (PHP)

Static-friendly PHP website built to the "Academic Excellence System" design spec
(maroon institutional palette, Hanken Grotesk, 8px rhythm, flat/minimal depth).

## Stack
PHP 8 (no framework, no Composer) · HTML5 · CSS3 (custom design-token system) · Vanilla JavaScript

## Run locally
```bash
cd carmel-school
php -S localhost:8000
```
Open http://localhost:8000

## Deploy
Upload the folder to any PHP 8 host (Apache/Nginx + PHP-FPM, cPanel, shared hosting).
Point the document root at the project folder. Ensure `storage/` is writable.

## Structure
```
carmel-school/
├── index.php          Home
├── about.php          About Us
├── academics.php      Academic programmes
├── results.php        Examination results (filterable table + download)
├── elearning.php      Student login
├── admissions.php     Admissions + inquiry form + FAQ
├── gallery.php        Photo gallery
├── contact.php        Contact details + message form
├── portal.php         Academician (staff) portal login
├── api/download.php   Document download endpoint
├── includes/          config.php, header.php, footer.php
├── storage/           Form submission logs (writable)
└── assets/            css/style.css, js/main.js, img/*
```

## Notes
- All forms use CSRF tokens, server-side validation and output escaping (`e()`).
- Login screens are UI + validation only; wire them to your user table with
  `password_verify()` before going live.
- Results and gallery data live in `includes/config.php` — replace those helper
  functions with database queries (PDO) when connecting a real backend.
- Design tokens are all defined at the top of `assets/css/style.css`.
