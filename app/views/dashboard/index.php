<?php require_once __DIR__ . '/../templates/header.php'; ?>

<div class="row">
    <div class="col-12">
        <h4 class="fw-bold mb-4">
            <i class="bi bi-house text-primary"></i>
            Selamat datang, <?= htmlspecialchars($_SESSION['user_name']) ?>!
        </h4>
    </div>

    <div class="col-md-4 mb-3">
        <div class="card p-3 text-center">
            <i class="bi bi-file-earmark display-5 text-primary"></i>
            <h5 class="mt-2">File Saya</h5>
            <h2 class="fw-bold text-primary">0</h2>
        </div>
    </div>
    <div class="col-md-4 mb-3">
        <div class="card p-3 text-center">
            <i class="bi bi-share display-5 text-success"></i>
            <h5 class="mt-2">File Dibagikan</h5>
            <h2 class="fw-bold text-success">0</h2>
        </div>
    </div>
    <div class="col-md-4 mb-3">
        <div class="card p-3 text-center">
            <i class="bi bi-shield-check display-5 text-warning"></i>
            <h5 class="mt-2">File Terenkripsi</h5>
            <h2 class="fw-bold text-warning">0</h2>
        </div>
    </div>
</div>

<div class="card p-4 mt-2">
    <h5 class="fw-bold mb-3">
        <i class="bi bi-clock-history text-secondary"></i> File Terbaru
    </h5>
    <p class="text-muted text-center py-4">
        <i class="bi bi-inbox display-4 d-block mb-2"></i>
        Belum ada file.
        <a href="<?= APP_URL ?>/filehandler/upload">Upload File Sekarang!</a>
    </p>
</div>

<?php require_once __DIR__ . '/../templates/footer.php'; ?>