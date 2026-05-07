</div>
<footer class="text-center text-muted py-4 mt-5">
    <small>
        <i class="bi bi-shield-check text-success"></i>
        <?= APP_NAME ?> &copy; <?= date('Y') ?> --
        SECURE FILE SHARING SYSTEM | INFORMATION SECURITY AND ASSURANCE
        UNIVERSITAS SURABAYA
    </small>
</footer>

<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
<?php if (isset($_SESSION['user_id'])): ?>
    <div class="modal fade" id="timeoutModal" tabindex="-1" data-bs-backdrop="static">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content border-warning">
                <div class="modal-header bg-warning">
                    <h5 class="modal-title">
                        <i class="bi bi-clock-history"></i> Session Akan Berakhir!
                    </h5>
                </div>
                <div class="modal-body text-center">
                    <p>Session Anda akan berakhir dalam <strong><span id="countdown">60</span> detik</strong></p>
                    <p class="text-muted">Klik "Tetap Login" untuk melanjutkan sesi</p>
                </div>
                <div class="modal-footer">
                    <a href="<?= APP_URL ?>/auth/logout" class="btn btn-danger">
                        <i class="bi bi-check-circle"></i> Logout Sekarang
                    </a>
                    <button type="button" class="btn btn-primary" id="stayLoggedIn">
                        <i class="bi bi-check-circle"></i> Tetap Login
                    </button>
                </div>
            </div>
        </div>
    </div>
    
    <script>
        const SESSION_TIMEOUT = <?= SESSION_TIMEOUT ?> // dlm detik
        const WARNING_BEFORE = 60; // Tampilkan warning 60 detik sblm timeout
        let warningShown = false;
        let countdownInterval = null;
        let timeoutModal = new bootstrap.Modal(document.getElementById('timeoutModal'));

        // Reset timer tiap ada aktivitas
        let lastActivity = Date.now();
        ['mousemove', 'keypress', 'click', 'scroll'].forEach(event => {
            document.addEventListener(event, () => {lastActivity = Date.now(); });
        });

        // Cek setiap 5 detik
        setInterval(() => {
            const elapsed = (Date.now() - lastActivity) / 1000;
            const remaining = SESSION_TIMEOUT - elapsed;

            if(remaining <= WARNING_BEFORE && !warningShown) {
                // Tampilkan warning modal
                warningShown = true;
                timeoutModal.show();
                
                let countdown = Math.floor(remaining);
                document.getElementById('countdown').textContent = countdown;

                countdownInterval = setInterval(() => {
                    countdown--;
                    document.getElementById('countdown').textContent = countdown;
                    if (countdown <= 0) {
                        clearInterval(countdownInterval);
                        window.location.href= '<?= APP_URL ?>/auth/logout';
                    }
                }, 1000);
            }

            // Klo udh expired, paksa logout
            if(remaining <= 0){
                window.location.href = '<?= APP_URL ?>/auth/logout';
            }
        }, 5000);

        // Tombol "tetap login" - kirim request ke server utk refresh session
        document.getElementById('stayLoggedIn').addEventListener('click', () => {
            fetch('<?= APP_URL ?>/auth/refresh', { method: 'POST' })
                .then(() => {
                    warningShown = false;
                    lastActivity = Date.now();
                    clearInterval(countdownInterval);
                    timeoutModal.hide();
                });
        });
    </script>
<?php endif; ?>
</body>
</html>
