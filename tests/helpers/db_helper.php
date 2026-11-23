<?php
require_once __DIR__ . '/../../config.php';
require_once __DIR__ . '/../../app/core/Database.php';

$action = $argv[1] ?? '';
$db = Database::getInstance()->getConnection();

if ($action === 'reset_attempts') {
    $db->exec('DELETE FROM login_attempts');
    $db->exec('DELETE FROM security_logs');
} elseif ($action === 'seed') {
    $hash = password_hash('password123', PASSWORD_BCRYPT);

    // Pastikan user@example.com ada
    $stmt = $db->prepare("INSERT INTO user (name, email, password, role) VALUES ('User Pengguna', 'user@example.com', ?, 'user') ON DUPLICATE KEY UPDATE password = ?, role = 'user'");
    $stmt->execute([$hash, $hash]);

    // Pastikan admin@example.com ada
    $stmt2 = $db->prepare("INSERT INTO user (name, email, password, role) VALUES ('Administrator ISA', 'admin@example.com', ?, 'admin') ON DUPLICATE KEY UPDATE password = ?, role = 'admin'");
    $stmt2->execute([$hash, $hash]);
}
