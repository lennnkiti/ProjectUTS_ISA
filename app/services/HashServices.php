<?php
// =========== Hash & Token Generator Service ===========

class HashServices {
    // Hash menggunakan SHA-256 utk integrity check
    public function hashFile(string $filePath): string {
        if (!file_exists($filePath)) {
            throw new InvalidArgumentException('File tidak ditemukan: ' . $filePath);
        }
        return hash_file('sha256', $filePath);
    }

    // Verifikasi integritas file
    public function verifyFile(string $filePath, string $expectedHash): bool {
        $actualHash = $this->hashFile($filePath);
        return hash_equals($expectedHash, $actualHash);
    }

    // Generate nama file yang terenkripsi unik
    public function generateEncryptedName(string $originalName): string {
        $extension = pathinfo($originalName, PATHINFO_EXTENSION);
        $randomPart = bin2hex(random_bytes(16));
        $timestamp = time();
        return $randomPart . '_' . $timestamp . '.enc';
    }

    public function generateToken(int $length = 32): string {
        return bin2hex(random_bytes($length));
    }
}

?>