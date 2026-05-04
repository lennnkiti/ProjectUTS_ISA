<?php
// =========== Entrypoint Aplikasi ===========

session_start();
date_default_timezone_set('Asia/Jakarta');

// Load configuration
require_once __DIR__ . '/../config.php';
require_once __DIR__ . '/../vendor/autoload.php';

// load core class
require_once __DIR__ . '/../app/core/Database.php';
require_once __DIR__ . '/../app/core/Controller.php';
require_once __DIR__ . '/../app/core/App.php';

// Session timeout checking
if (isset($_SESSION['user_id'])) {
    $lastActivity = $_SESSION['last_activity'] ?? time();
    $elapsed = time() - $lastActivity;

    if ($elapsed > SESSION_TIMEOUT) {
        // Session expired, destroy dan redirect ke login page
        $oldName = $_SESSION['user_name'] ?? '';
        session_unset();
        session_destroy();
        session_start();
        $_SESSION['timeout_msg'] = 'Sesi anda telah berakhir karena tidak ada aktivitas selama 30 menit. Silahkan login kembali!';
        header('Location:  '. 'http://securefilesharing.local/auth/login');
        exit();
    }

    // Reset timer tiap ada aktivitas
    $_SESSION['last_activity'] = time();
}

new App();
?>