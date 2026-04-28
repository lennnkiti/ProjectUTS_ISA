<?php
// =========== Encryption & Decryption Service ===========

class CryptoServices {
    private string $key;
    private string $cipher;

    public function __construct() {
        // Key di hash jadi tempat 32 byte
        $this -> key = hash('sha256'. AES_KEY, true);
        $this -> cipher = AES_CIPHER;
    }
    
    // Enkripsi file
    public function encryptFile(string $filePath): array {
        $plaintext = file_get_contents($filePath);
        if($plaintext == false) {
            throw new RuntimeException('Gagal membaca file: ' . $filePath);
        }

        //Generate IV random 16 byte utk AES-256-CBC
        $iv = openssl_random_pseudo_bytes(
            openssl_cipher_iv_length($this -> cipher)
        );

        $encrypted = openssl_encrypt(
            $plaintext,
            $this -> cipher,
            $this -> key,
            OPENSSL_RAW_DATA,
            $iv
        );

        if ($encrypted == false) {
            throw new RuntimeException('Enkripsi Gagal');
        }
        
        return [
            'encrypted' => $encrypted,
            'iv' => base64_encode($iv)
        ];
    }

    // Dekripsi file
    public function decryptFile(string $encryptedPath, string $iv): string {
        $encrypted = file_get_contents($encryptedPath);
        if($encrypted == false) {
            throw new RuntimeException('Gagal membaca file terenkripsi');
        }

        $decrypted = openssl_decrypt(
            $encrypted,
            $this -> cipher,
            $this -> key,
            OPENSSL_RAW_DATA,
            based64_decode($iv) 
        );

        if($decrypted == false) {
            throw new RuntimeException('Dekripsi Gagal: file mungkin corrupt');
        }

        return $decrypted;
    }
}
?>