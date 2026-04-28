<?php
// =========== Entrypoint Aplikasi ===========

session_start();

// Load configuration
require_once __DIR__ . '/../config.php';

// load core class
require_once __DIR__ . '/../app/core/Database.php';
require_once __DIR__ . '/../app/core/Controller.php';
require_once __DIR__ . '/../app/core/App.php';

new App();
?>