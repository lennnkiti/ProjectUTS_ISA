<?php
require_once __DIR__ . '/../../config.php';
require_once __DIR__ . '/../../app/core/Database.php';

$db = Database::getInstance()->getConnection();
$users = $db->query("SELECT iduser, email, role, password FROM user")->fetchAll();
foreach ($users as $u) {
    echo $u['email'] . ' | ' . $u['role'] . ' | match: ' . (password_verify('password123', $u['password']) ? 'YES' : 'NO') . PHP_EOL;
}
