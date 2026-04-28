<?php
$title = 'Register - ' . APP_NAME;
require_once __DIR__ . '/../templates/header.php';
?>

<div class="row justify-content-center mt-5">
    <div class="col-md-5">
        <div class="card p-4">
            <div class="text-center mb-4">
                <i class="bi bi-person-plus display-4 text-success"></i>
                <h4 class="mt-2 fw-bold">Buat Akun Baru</h4>
                <p class="text-muted">Buat akun baru Anda</p>
            </div>

            <?php if (!empty($error)): ?>
                <div class="alert alert-danger alert-dismissible fade show">
                    <i class="bi bi-exclamation-circle"></i>
                    <?= htmlspecialchars($error) ?>
                    <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
                </div>
            <?php endif; ?>

            <form method="POST" action="<?= APP_URL ?>/auth/register">
                <div class="mb-3">
                    <label class="form-label fw-semibold">Nama Lengkap</label>
                    <div class="input-group">
                        <span class="input-group-text"><i class="bi bi-person"></i></span>
                        <input type="text"
                                name="name"
                                class="form-control"
                                placeholder="John Doe"
                                value="<?= htmlspecialchars($old['name'] ?? '') ?>"
                                required>
                    </div>
                </div>
                <div class="mb-3">
                    <label class="form-label fw-semibold">Email</label>
                    <div class="input-group">
                        <span class="input-group-text"><i class="bi bi-envelope"></i></span>
                        <input type="email"
                                name="email"
                                class="form-control"
                                placeholder="email@example.com"
                                value="<?= htmlspecialchars($old['email'] ?? '') ?>"
                                required>
                    </div>
                </div>
                <div class="mb-3">
                    <label class="form-label fw-semibold">Password</label>
                    <div class="input-group">
                        <span class="input-group-text"><i class="bi bi-lock"></i></span>
                        <input type="password"
                                name="password"
                                class="form-control"
                                placeholder="Minimal 8 karakter"
                                required>
                    </div>
                </div>
                <div class="mb-4">
                    <label class="form-label fw-semibold">Konfirmasi Password</label>
                    <div class="input-group">
                        <span class="input-group-text"><i class="bi bi-lock-fill"></i></span>
                        <input type="password"
                                name="confirm_password"
                                class="form-control"
                                placeholder="Masukkan kembali password"
                                required>
                    </div>
                </div>
                <button type="submit" class="btn btn-success w-100 py-2 fw-semibold">
                    <i class="bi bi-person-plus"></i> Daftar Sekarang
                </button>
            </form>
            <hr class="my-3">
            <p class="text-center text-muted mb-0">
                Sudah punya akun? 
                <a href="<?= APP_URL ?>/auth/login" class="text-primary fw-semibold">
                    Masuk Sekarang
                </a>
            </p>
        </div>
    </div>
</div>

<?php require_once __DIR__ . '/../templates/footer.php'; ?>