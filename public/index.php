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

new App();
?>