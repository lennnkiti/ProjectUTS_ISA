<?php require_once __DIR__ . '/../templates/header.php'; ?>

<?php if (!empty($_SESSION['upload_success'])): ?>
    <div class="alert alert-success alert-dismissible fade show">
        <i class="bi bi-check-circle"></i>
        <?= htmlspecialchars($_SESSION['upload_success']) ?>
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    </div>
    <?php unset($_SESSION['upload_success']); ?>
<?php endif; ?>

<div class="row">
    <div class="col-12">
        <h4 class="fw-bold mb-4">
            <i class="bi bi-house text-primary"></i>
            Selamat datang, <?= htmlspecialchars($_SESSION['user_name']) ?>!
        </h4>
        <div>
            <a href="<?= APP_URL ?>/report/exportPdf" class="btn btn-outline-danger me-2">
                <i class="bi bi-file-pdf"></i> Export PDF
            </a>
            <a href="<?= APP_URL ?>/filehandler/upload" class="btn btn-primary">
                <i class="bi bi-upload"></i> Upload File
            </a>
        </div>
    </div>
</div>

<?php if (!empty($sharedUrl)): ?>
<div class="alert alert-success alert-dismissible fade show">
    <i class="bi bi-check-circle"></i>
    <strong>Shared link berhasil dibuat!</strong><br>
    <a href="<?= htmlspecialchars($sharedUrl) ?>" target="_blank" class="text-break">
        <?= htmlspecialchars($sharedUrl) ?>
    </a>
    <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
</div>
<?php endif; ?>

<!-- Stats Card -->
<div class="row mb-4">
    <div class="col-md-4 mb-3">
        <div class="card p-3 text-center">
            <i class="bi bi-file-earmark display-5 text-primary"></i>
            <h5 class="mt-2">Total  FIle</h5>
            <h2 class="fw-bold text-primary"><?= count($files) ?></h2>
        </div>
    </div>
    <div class="col-md-4 mb-3">
        <div class="card p-3 text-center">
            <i class="bi bi-shield-lock display-5 text-success"></i>
            <h5 class="mt-2">Terenkripsi</h5>
            <h2 class="fw-bold text-success"><?= count($files) ?></h2>
        </div>
    </div>
    <div class="col-md-4 mb-3">
        <div class="card p-3 text-center">
            <i class="bi bi-hdd display-5 text-warning"></i>
            <h5 class="mt-2">Storage</h5>
            <h2 class="fw-bold text-warning"></h2>
                <?php
                    $totalSize = 0;
                    foreach ($files as $f) {
                        $path = UPLOAD_PATH . $f['encrypted_name'];
                        if (file_exists($path)) $totalSize += filesize($path);
                    }
                    echo round($totalSize / 1024, 1) . 'KB'
                ?>
        </div>
    </div>
</div>

<!-- File List -->
<div class="card p-4">
    <h5 clas="fw-bold mb-3">
        <i class="bi bi-folder2-open text-secondary"></i> File Saya
    </h5>

    <?php if(empty($files)): ?>
        <p class="text-muted text-center py-4">
            <i class="bi bi-inbox display-4 d-block mb-2"></i>
            Belum ada file.
            <a href="<?= APP_URL ?>/filehandler/upload">Upload Sekarang!</a>
        </p>
    <?php else: ?>
        <div class="table-responsive">
            <table class="table table-hover align-middle">
                <thead class="table-light">
                    <tr>
                        <th>#</th>
                        <th>Nama File</th>
                        <th>Hash SHA-256</th>
                        <th>Tanggal Upload</th>
                        <th>Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    <?php foreach ($files as $i => $file): ?>
                        <tr>
                            <td><?= $i + 1 ?></td>
                            <td>
                                <i class="bi bi-file-earmark-lock text-primary"></i>
                                <?= htmlspecialchars($file['original_name']) ?>
                                <br>
                                <small class="text-muted"><?= $file['encrypted_name'] ?></small>
                            </td>
                            <td>
                                <code style="font-size:10px">
                                    <?= substr($file['file_hash'], 0, 20) ?>...
                                </code>
                            </td>
                            <td>
                                <small><?= $file['uploaded_at'] ?></small>
                            </td>
                            <td>
                                <a href="<?= APP_URL ?>/filehandler/download/<?= $file['idfiles'] ?>"
                                class="btn btn-sm btn-success">
                                <i class="bi bi-download"></i>
                                </a>
                                <a href="<?= APP_URL ?>/filehandler/share/<?= $file['idfiles'] ?>"
                                class="btn btn-sm btn-info text-white"
                                onclick="return confirm('Buat shared link untuk file ini?')">
                                <i class="bi bi-share"></i>
                                </a>
                                <a href="<?= APP_URL ?>/filehandler/delete/<?= $file['idfiles'] ?>"
                                class="btn btn-sm btn-danger"
                                onclick="return confirm('Hapus file ini permanen?')">
                                <i class="bi bi-trash"></i>
                                </a>
                            </td>
                        </tr>
                    <?php endforeach; ?>
                </tbody>
            </table>
        </div>
    <?php endif; ?>
</div>
<?php require_once __DIR__ . '/../templates/footer.php'; ?>