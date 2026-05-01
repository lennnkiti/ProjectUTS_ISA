<?php
// =========== Query database utk files ===========

class File_model {
    private PDO $db;

    public function __construct() {
        $this->db = Database::getInstance() -> getConnection();
    }

    // Simpan data file setelah upload
    public function saveFile(int $userId, string $originalName, string $encryptedName, string $fileHash, string $iv): bool {
        $stmt = $this->db->prepare(
            'INSERT INTO files (user_iduser, original_name, encrypted_name, file_hash, encryption_iv)
            VALUES (?, ?, ?, ?, ?)'
        );
        return $stmt->execute([$userId, $originalName, $encryptedName, $fileHash, $iv]);
    }

    // Ambil semua file milik user tertentu
    public function getFilesByUser(int $userId): array {
        $stmt = $this->db->prepare(
            'SELECT * FROM files WHERE user_iduser = ? ORDER BY uploaded_at DESC'
        );
        $stmt->execute([$userId]);
        return $stmt->fetchAll();
    }

    // Ambil file berdasarkan ID
    public function getFileById(int $fileId): array|false {
        $stmt = $this->db->prepare(
            'SELECT * FROM files WHERE idfiles = ? LIMIT 1'
        );
        $stmt->execute([$fileId]);
        return $stmt->fetch();
    }

    // Ambil file berdasarkan ID + validasi owner
    public function getFileByIdAndUser(int $fileId, int $userId): array|false {
        $stmt = $this->db->prepare(
            'SELECT * FROM files 
            WHERE idfiles = ? AND user_iduser = ? LIMIT 1'
        );
        $stmt->execute([$fileId, $userId]);
        return $stmt->fetch();
    }

    // Hapus file dari Database
    public function deleteFile(int $fileId): bool {
        // hapus shared link sebelum hapus file
        $stmt = $this->db->prepare(
            'DELETE FROM shared_link WHERE files_idfiles = ?'
        );
        $stmt->execute([$fileId]);

        $stmt = $this->db->prepare(
            'DELETE FROM files WHERE idfiles = ?'
        );
        return $stmt->execute([$fileId]);
    }

    // Ambil semua file buat admin
    public function getAllFiles(): array {
        $stmt = $this->db->query(
            'SELECT f.*, u.name AS owner_name, u.email AS owner_email
            FROM files f INNER JOIN user u on f.user_iduser = u.iduser
            ORDER BY f.uploaded_at DESC'
        );
        return $stmt->fetchAll();
    }

    // Simpan shared lnk
    public function saveSharedLink(int $fileId, string $token, string $expiredAt): bool {
        $stmt = $this->db->prepare(
            'INSERT INTO shared_link (files_idfiles, token, expired_at)
            VALUES (?, ?, ?)'
        );
        return $stmt->execute([$fileId, $token, $expiredAt]);
    }

    // Ambil file via token shared link
    public function getFileByToken(string $token): array|false {
        $stmt = $this->db->prepare(
            'SELECT f.*, s.token, s.expired_at
            FROM shared_link s INNER JOIN files f On s.files_idfiles = f.idfiles
            WHERE s.token = ? LIMIT 1'
        );
        $stmt->execute([$token]);
        return $stmt->fetch();
    }

    // Ambil shared links milik file tertentu
    public function getSharedLinksByFile(int $fileId): array {
        $stmt = $this->db->prepare(
            'SELECT *
            FROM shared_link
            WHERE files_idfiles = ?
            ORDER BY created_at DESC'
        );
        $stmt->execute([$fileId]);
        return $stmt->fetchAll();
    }
}
?>