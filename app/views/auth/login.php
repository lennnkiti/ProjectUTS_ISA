<?php
require_once __DIR__ . '/../../services/SecurityService.php';
$title = 'Login - ' . APP_NAME;
require_once __DIR__ . '/../templates/header.php';
?>

<div class = "row justify-content-center mt-5">
    <div class="col-md-5">
        <div class="card p-4">
            <div class="text-center mb-4">
                <i class="bi bi-shield-lock display-4 text-primary"></i>
                <h4 class="mt-2 fw-bold"><?= APP_NAME ?></h4>
                <p class = "text-muted">Masuk ke akun Anda</p>
            </div>

            <?php if (!empty($error)): ?>
                <div class="alert alert-danger alert-dismissible fade show">
                    <i class="bi bi-exclamation-circle"></i>
                    <?= htmlspecialchars($error) ?>
                    <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
                </div>
            <?php endif; ?>

            <?php if (!empty($_SESSION['timeout_msg'])): ?>
                <div class="alert alert-warning alert-dismissible fade show">
                    <i class="bi bi-clock-history"></i>
                    <?= htmlspecialchars($_SESSION['timeout_msg']) ?>
                    <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
                </div>
                <?php unset($_SESSION['timeout_msg']); ?>
            <?php endif; ?>

            <?php if (!empty($success)): ?>
                <div class = "alert alert-success">
                    <i class="bi bi-check-circle"></i>
                    <?= htmlspecialchars($success) ?>
                </div>
            <?php endif; ?>

            <form method="POST" action="<?= APP_URL ?>/auth/login">
                <!-- CSRF PROTECTION -->
                <input type="hidden" name="csrf_token"
                    value="<?= SecurityService::generateCSRFToken() ?>">
                <div class="mb-3">
                    <label class="form-label fw-semibold">Email</label>
                    <div class="input-group">
                        <span class="input-group-text"><i class="bi bi-envelope"></i></span>
                        <input type="email"
                                name="email"
                                class="form-control"
                                placeholder="email@example.com"
                                required autofocus>
                    </div>
                </div>
                <div class="mb-4">
                    <label class="form-label fw-semibold">Password</label>
                    <div class="input-group">
                        <span class="input-group-text"><i class="bi bi-lock"></i></span>
                        <input type="password"
                                name="password"
                                class="form-control"
                                placeholder="Masukkan password"
                                required>
                    </div>
                </div>
                <button type="submit" class="btn btn-primary w-100 py-2 fw-semibold">
                    <i class="bi bi-box-arrow-in-right"></i> Login
                </button>
            </form>

            <hr class="my-3">
            <p class="text-center text-muted mb-0">
                Belum punya akun? 
                <a href="<?= APP_URL ?>/auth/register" class="text-primary fw-semibold">
                    Daftar Sekarang
                </a>
            </p>
        </div>
    </div>
</div>

<?php require_once __DIR__ . '/../templates/footer.php'; ?>