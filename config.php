<?php
// Konfigurasi dasar aplikasi
date_default_timezone_set('Asia/Jakarta');

// Konfigurasi Database
define('DB_HOST', '127.0.0.1');
define('DB_PORT', '3306'); // Port default MySQL
define('DB_USER', 'root'); 
define('DB_PASS', 'rahasia_admin');     
define('DB_NAME', 'isa_uts'); // Sesuaikan dengan nama DB kamu

// Konfigurasi application
define('APP_URL', 'http://10.122.229.44'); // IP Wifi
//define('APP_URL', 'http://securefilesharing.local');
define('APP_NAME', 'Pria Surabaya\'s Secure File Sharing');

// Konfigurasi upload
define('UPLOAD_PATH', __DIR__ . '/public/uploads/');    
define('MAX_FILE_SIZE', 20 * 1024 * 1024); // 20 MB

// Konfigurasi AES
define('AES_KEY', 'ISA2026_SecureKey_AES256_UBAYA!!'); // Kunci AES (harus 32 karakter untuk AES-256)
define('AES_CIPHER', 'AES-256-CBC'); // Cipher untuk AES-256

// Default expired link (dalam jam)
define('LINK_EXPIRY_HOURS', 24);

// Session timeout
define('SESSION_TIMEOUT', 30 * 60);