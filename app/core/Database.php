<?php
// ======== Koneksi PDO ke MySQL ========
class Database {
    private static $instance = null;
    private $pdo;
    
    private function __construct() {
        $dsn = 'mysql:host=' . DB_HOST .
                ';port=' . DB_PORT .
                ';dbname=' . DB_NAME . 
                ';charset=utf8mb4';

        $options = [
            PDO::ATTR_ERRMODE               => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE    => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES      => false,
            PDO::MYSQL_ATTR_INIT_COMMAND    => "SET time_zone = '+07:00'"
        ];

        try {
            $this->pdo = new PDO($dsn, DB_USER, DB_PASS, $options);
        } catch (PDOException $e) {
            die('Koneksi DB Gagal: ' . $e->getMessage());
        }
    }

    // Singleton
    public static function getInstance() {
        if (self::$instance === null) {
            self::$instance = new Database();
        }
        return self::$instance;
    }

    public function getConnection(): PDO {
        return $this->pdo;
    }
}

?>