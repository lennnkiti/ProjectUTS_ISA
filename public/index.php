<?php
// =========== Entrypoint Aplikasi ===========

session_start();

// Load configuration
require_once __DIR__ . '/../config.php';

// load core class
require_once __DIR__ . '/../app/core/Database.php';
//require_once __DIR__ . '/../app/core/Controller.php';
//require_once __DIR__ . '/../app/core/App.php';

//new App();


// Test koneksi database
$db = Database::getInstance()->getConnection();
$stmt = $db->query("SELECT COUNT(*) as total FROM user");
$result = $stmt->fetch();

echo "<h2>✅ Foundation Test</h2>";
echo "<p>Database: Connected ✅</p>";
echo "<p>Total user: " . $result['total'] . "</p>";
echo "<p>APP_URL: " . APP_URL . "</p>";
?>