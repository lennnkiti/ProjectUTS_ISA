<?php
// =========== Querty untuk User Model ===========

class User_model {
    private PDO $db;

    public function __construct() {
        $this -> db = Database::getInstance() -> getConnection();
    }

    // Ambil user berdasarkan email buat login
    public function getUserByEmail(string $email): array|false {
        $stmt = $this -> db -> prepare(
            'SELECT * FROM user WHERE email = ? LIMIT 1'
        );
        $stmt -> execute([$email]);
        return $stmt -> fetch();
    }

    // Ambil user berdasarkan ID (untuk session)
    public function getUserById(int $id): array|false {
        $stmt = $this -> db -> prepare(
            'SELECT iduser, name, email, role, created_at FROM user WHERE iduser = ? LIMIT 1'
        );
        $stmt -> execute([$id]);
        return $stmt -> fetch();
    }

    // Cek email sudah terdaftar atau belum (untuk register)
    public function emailExists(string $email): bool {
        $stmt = $this -> db -> prepare(
            'SELECT COUNT(*) FROM user WHERE email = ?'
        );
        $stmt -> execute([$email]);
        return $stmt -> fetchColumn() > 0;
    }

    // Register user baru
    public function createUser(string $nama, string $email, string $password): bool {
        $hashedPassword = password_hash($password, PASSWORD_BCRYPT, ['cost' => 12]);

        $stmt = $this -> db -> prepare(
            'INSERT INTO user (name, email, password, role) VALUES (?, ?, ?, ?)'
        );
        return $stmt -> execute([$nama, $email, $hashedPassword, 'user']);
    }

    // Ambil semua user (utk admin)
    public function getAllUsers(): array {
        $stmt = $this -> db -> query(
            'SELECT iduser, name, email, role, created_at FROM user ORDER BY created_at DESC'
        );
        return $stmt -> fetchAll();
    }
}
?>