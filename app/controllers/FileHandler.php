<?php
// =========== Upload, Download, Share, Delete File Handler ===========

class FileHandler extends Controller {
    private object $fileModel;
    private object $cryptoService;
    private object $hashService;
    private object $securityService;

    public function __construct() {
        $this->requireLogin();

        require_once __DIR__ . '/../services/CryptoServices.php';
        require_once __DIR__ . '/../services/HashServices.php';
        require_once __DIR__ . '/../services/SecurityService.php';

        $this->fileModel = $this->model('File_model');
        $this->cryptoService = new CryptoServices();
        $this->hashService = new HashServices();
        $this->securityService = new SecurityService();
    }

    // UPLOAD
    public function upload(): void {
        if ($_SERVER['REQUEST_METHOD'] === 'POST') {
            // validasi file ada
            if (!isset($_FILES['file']) || $_FILES['file']['error'] !== UPLOAD_ERR_OK) {
                // Ambil kode error aslinya
                $errorCode = $_FILES['file']['error'] ?? 'Tidak ada index file';
    
                $pesanError = 'Terjadi error saat upload! ';
                if ($errorCode == 1) $pesanError = 'Ukuran file melebihi limit di php.ini (maks 20MB)!';
                if ($errorCode == 3) $pesanError = 'File hanya terupload sebagian (koneksi terputus)!';
                if ($errorCode == 4) $pesanError = 'Tidak ada file yang dipilih!';
                if ($errorCode == 6) $pesanError = 'Missing temporary folder di server Linux!';
                if ($errorCode == 7) $pesanError = 'Gagal menulis file ke disk (Masalah Permission)!';

                $this->view('dashboard/upload', [
                'title'       => 'Upload File',
                'currentPage' => 'upload',
                'error'       => $pesanError . ' (Error Code: ' . $errorCode . ')'
            ]);
            return;
        }

            $file = $_FILES['file'];
            $originalName = basename($file['name']);
            $tmpPath = $file['tmp_name'];
            $fileSize = $file['size'];

            // Validasi ukuran file
            $blockedExt = ['php', 'exe', 'sh', 'bat', 'cmd', 'js'];
            $ext = strtolower(pathinfo($originalName, PATHINFO_EXTENSION));
            if (in_array($ext, $blockedExt)) {
                $this->view('dashboard/upload', [
                    'title' => 'Upload File',
                    'currentPage' => 'upload',
                    'error' => 'Tipe file tidak diperbolehkan!'
                ]);
                return;
            }

            try{
                // 1. Enkripsi dgn AES-256-CBC
                $encrypted = $this->cryptoService->encryptFile($tmpPath);
                $encryptedName = $this->hashService->generateEncryptedName($originalName);
                $savePath = UPLOAD_PATH . $encryptedName;

                // 3. Simpan file terenkripsi ke disk
                file_put_contents($savePath, $encrypted['encrypted']);

                // 4. Hash file SETELAH enkripsi untuk integrity check
                $encryptedHash = $this->hashService->hashFile($savePath);

                // 5. Simpan metadata ke database
                $saved = $this->fileModel->saveFile(
                    $_SESSION['user_id'],
                    $originalName,
                    $encryptedName,
                    $encryptedHash,
                    $encrypted['iv']
                );

                if($saved) {
                    $_SESSION['upload_success'] = 'File "' . htmlspecialchars($originalName) . '" berhasil diupload dan dienkripsi!';
                    $this->redirect('dashboard');
                } else {
                    $this->view('dashboard/upload', [
                        'title' => 'Upload File',
                        'currentPage' => 'upload',
                        'error' => 'Gagal menyimpan file!'
                    ]);
                }
                
            } catch (Exception $e) {
                $this->view('dashboard/upload', [
                    'title' => 'Upload File',
                    'currentPage' => 'upload',
                    'error' => 'Error: ' . $e->getMessage()
                ]);
            }

        } else {
            $this->view('dashboard/upload', [
                'title' => 'Upload File',
                'currentPage' => 'upload'
            ]);
        }
    }

    // DOWNLOAD
    public function download(int $fileId): void {
        // Ambil file, pastikan user yang memiliki
        $file = $this->fileModel->getFileByIdAndUser($fileId, $_SESSION['user_id']);

        if(!$file) {
            if($_SESSION['user_role'] === 'admin'){
                die('<div class="alert alert-danger">Anda tidak boleh membaca file user!</div>');
            } else {
                die('<div class="alert alert-danger">File tidak ditemukan atau bukan milik Anda!</div>');
            }
        }

        $encryptedPath = UPLOAD_PATH . $file['encrypted_name'];

        if(!file_exists($encryptedPath)){
            die('<div class="container mt-4"><div class="alert alert-danger">
                <i class="bi bi-exclamation-triangle"></i>
                File fisik tidak ditemukan!</div></div>');
        }

        // Integrity check, apakah file sudah dimodifikasi??
        $currentHash = $this->hashService->hashFile($encryptedPath);

        if (!hash_equals($file['file_hash'], $currentHash)) {
            // Hash berbeda = file sudah dimodifikasi!
            $this->securityService->logSecurityEvent(
                'FILE_INTEGRITY_FAILED',
                'File ' . $file['original_name'] . ' hash mismatch!'
            );
            die('<div class="container mt-4"><div class="alert alert-danger">
                <i class="bi bi-shield-x"></i>
                <strong>Integrity Check Gagal!</strong><br>
                File telah dimodifikasi atau corrupt. Download di cancel demi keamanan.
                </div></div>');
        }

        try{
            // Dekripsi file
            $decrypted = $this->cryptoService->decryptFile(
                $encryptedPath,
                $file['encryption_iv']
            );

            // Kirim file ke browser
            header('Content-Type: application/octet-stream');
            header('Content-Disposition: attachment; filename="' . $file['original_name']. '"');
            header('Content-Length: '. strlen($decrypted));
            echo $decrypted;
            exit();
        } catch (Exception $e){
            die('Gagal mendekripsi file: ' . $e->getMessage());
        }
    }

    // SHARE
    public function share(int $fileId): void {
        $file = $this->fileModel->getFileByIdAndUser($fileId, $_SESSION['user_id']);

        if(!$file){
            die('File tidak ditemukan!');
        }

        // Generate token unik
        $token = $this->hashService->generateToken();
        $expiredAt = date('Y-m-d H:i:s',  strtotime('+' . LINK_EXPIRY_HOURS.' hours'));

        $saved = $this->fileModel->saveSharedLink($fileId, $token, $expiredAt);

        if($saved) {
            $shareUrl = APP_URL . '/filehandler/shared/' . $token;
            $this->redirect('dashboard?shared=' . urlencode($shareUrl));
        } else {
            die('Gagal membuat shared link!');
        }
    }

    // Akses via shared link
    public function shared(string $token): void{
        $file = $this->fileModel->getFileByToken($token);

        if(!$file) {
            die('<h2>Link tidak valid!</h2>');
        }

        // Cek expired
        if(strtotime($file['expired_at']) < time()) {
            die('<h2>Link sudah expired!</h2>');
        }

        $encryptedPath = UPLOAD_PATH . $file['encrypted_name'];

        try{
            $decrypted = $this->cryptoService->decryptFile(
                $encryptedPath,
                $file['encryption_iv']
            );

            header('Content-Type: application/octet-stream');
            header('Content-Disposition: attachment; filename="' . $file['original_name'].'"');
            header('Content-Length: ' . strlen($decrypted));
            echo $decrypted;
            exit();
        } catch (Exception $e) {
            die('Gagal mendekripsi file: ' . $e->getMessage());
        }
    }

    // Delete
    public function delete(int $fileId): void {
        if ($_SESSION['user_role'] === 'admin') {
            $file = $this->fileModel->getFileById($fileId);
        } else {
            $file = $this->fileModel->getFileByIdAndUser($fileId, $_SESSION['user_id']);
        }

        if(!$file) {
            die('File tidak ditemukan!');
        }

        // Hapus file fisik
        $encryptedPath = UPLOAD_PATH . $file['encrypted_name'];
        if(file_exists($encryptedPath)) {
            unlink($encryptedPath);
        }

        // Hapus dari databsae
        $this->fileModel->deleteFile($fileId);
        $this->redirect('dashboard');
    }
}
?>