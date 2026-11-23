<?php
// router.php untuk PHP Built-in Web Server
$uri = urldecode(parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH));
$publicPath = __DIR__ . '/public';

// Jika request adalah file statis yang ada di public/, sajikan langsung
if ($uri !== '/' && file_exists($publicPath . $uri)) {
    return false;
}

// Set parameter $_GET['url'] agar sesuai dengan App::parseUrl()
$_GET['url'] = ltrim($uri, '/');
require_once $publicPath . '/index.php';
