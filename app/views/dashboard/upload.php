<?php require_once __DIR__ . '/../templates/header.php'; ?>
<div class="row justify-content-center">
    <div class="col-md-7">
        <div class="card p-4">
            <h5 class="fw-bold mb-4">
                <i class="bi bi-upload text-primary"></i> Upload File Terenkripsi
            </h5>

            <?php if (!empty($error)): ?>
                <div class="alert alert-danger">
                    <i class="bi bi-exclamation-circle"></i>
                    <?= htmlspecialchars($error) ?>
                </div>
            <?php endif; ?>

            <?php if(!empty($success)): ?>
                <div class="alert alert-success">
                    <i class="bi bi-check-circle"></i>
                    <?= htmlspecialchars($success) ?>
                </div>
            <?php endif; ?>

            <form method="POST"
                    action="<?= APP_URL ?>/filehandler/upload"
                    enctype="multipart/form-data">

                <div class="mb-4">
                    <label class="form-label fw-semibold">Pilih File</label>
                    <input type="file"
                            name="file"
                            class="form-control form-control-lg"
                            required>
                    <div class="form-text">
                        <i class="bi bi-info-circle"></i>
                        Maksimal 20MB. File dienkripsi dengan AES-256-CBC secara otomatis.
                        Dilarang mengupload file dengan format: .php, .exe, .sh, .bat
                    </div>
                </div>

                <div class="alert alert-info">
                    <i class="bi bi-shield-lock"></i>
                    <strong>Proses Keamanan:</strong>
                    File akan di hash (SHA-256) lalu dienkripsi (AES-256-CBC) lalu disimpan sebagai file .enc
                </div>

                <button type="submit" class="btn btn-primary w-100 py-2 fw-semibold">
                    <i class="bi bi-lock"></i> Upload dan enkripsi sekarang
                </button>
            </form>
        </div>
    </div>
</div>
<?php require_once __DIR__ . '/../templates/footer.php'; ?>