<?php require_once __DIR__ . '/../templates/header.php'; ?>

<?php
    // Data masking

    // Sensor email
    function maskEmail(string $email): string {
        [$local, $domain] = explode('@', $email);
        $masked = substr($local, 0, 2) . str_repeat('*', max(3, strlen($local) - 2 ));
        return $masked . '@' . $domain;
    }

    // Sensor hash
    function maskHash(string $hash): string {
        return substr($hash, 0 ,6) . '****' . substr($hash, -4);
    }

    // Sensor nama file enkripsi
    function maskEncryptedName(string $name): string {
        return substr($name, 0,8) . '********' . substr($name, -4);
    }
?>

<div class="d-flex justify-content-between align-items-center mb-4">
    <h4 class="fw-bold mb-0">
        <i class="bi bi-gear text-danger"></i> Admin Panel
    </h4>
    <a href="<?= APP_URL ?>/report/exportPdf" class="btn btn-outline-danger">
        <i class="bi bi-file-pdf"></i> Export Laporan PDF
    </a>
</div>


<!-- Stats -->
<div class="row mb-4">
    <div class="col-md-6 mb-3">
        <div class="card p-3 text-center">
            <i class="bi bi-people display-5 text-primary"></i>
            <h5 class="mt-2">Total User</h5>
            <h2 class="fw-bold text-primary"><?= count($allUsers) ?></h2>
        </div>
    </div>
    <div class="col-md-6 mb-3">
        <div class="card p-3 text-center">
            <i class="bi bi-files display-5 text-success"></i>
            <h5 class="mt-2">Total Files</h5>
            <h2 class="fw-bold text-success"><?= count($allFiles) ?></h2>
        </div>
    </div>
</div>

<!-- Table User -->
<div class="card p-4 mb-4">
    <h5 class="fw-bold mb-3">
        <i class="bi bi-people text-primary"></i> Daftar User
    </h5>
    <div class="table-responsive">
        <table class="table table-hover align middle">
            <thead class="table-light">
                <tr>
                    <th>#</th>
                    <th>Nama</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Bergabung</th>
                </tr>
            </thead>
            <tbody>
                <?php foreach ($allUsers as $i => $user): ?>
                    <tr>
                        <td><?= $i + 1 ?></td>
                        <td>
                            <i class="bi bi-person-circle text-secondary"></i>
                            <?= htmlspecialchars($user['name']) ?>
                        </td>
                        <td>
                            <?= htmlspecialchars(maskEmail($user['email'])) ?>
                            <i class="bi bi-eye-slash text-muted"
                                title="Email disensor untuk keamanan"></i>
                        </td>
                        <td>
                            <?php if ($user['role'] === 'admin'): ?>
                                <span class="badge bg-danger">Admin</span>
                            <?php else: ?>
                                <span class="badge bg-danger">User</span>
                            <?php endif; ?>
                        </td>
                        <td><small><?= $user['created_at'] ?></small></td>
                    </tr>
                <?php endforeach; ?>
            </tbody>
        </table>
    </div>
</div>

<!-- Table semua file -->
<div class="card p-4">
    <h5 class="fw-bold mb-3">
        <i class="bi bi-files text-success"></i> Semua File
    </h5>
    <div class="table-responsive">
        <table class="table table-hover align-middle">
            <thead class="table-light">
                <tr>
                    <th>#</th>
                    <th>Nama File</th>
                    <th>Pemilik</th>
                    <th>Hash SHA-256</th>
                    <th>Tanggal Upload</th>
                    <th>Aksi</th>
                </tr>
            </thead>
            <tbody>
                <?php foreach ($allFiles as $i => $file): ?>
                <tr>
                    <td><?= $i + 1 ?></td>
                    <td>
                        <i class="bi bi-file-earmark-lock text-primary"></i>
                        <?= htmlspecialchars($file['original_name']) ?>
                        <br>
                        <small class="text-muted">
                            <?= maskEncryptedName($file['encrypted_name']) ?>
                        </small>
                    </td>
                    <td>
                        <small>
                            <?= htmlspecialchars($file['owner_name']) ?><br>
                            <span class="text-muted"><?= htmlspecialchars(maskEmail($file['owner_email'])) ?></span>
                        </small>
                    </td>
                    <td>
                        <code style="font-size:10px">
                            <?= maskHash($file['file_hash']) ?>
                            <i class="bi bi-shield-lock text-success"
                                title="Hash disensor - Data Masking"></i>
                        </code>
                    </td>
                    <td><small><?= $file['uploaded_at'] ?></small></td>
                    <td>
                        <a href="<?= APP_URL ?>/filehandler/download/<?= $file['idfiles'] ?>"
                            class="btn btn-sm btn-success">
                            <i class="bi bi-download"></i>
                        </a>
                        <a href="<?= APP_URL ?>/filehandler/delete/<?= $file['idfiles'] ?>"
                            class="btn btn-sm btn-danger"
                            onclick="return confirm('Hapus file ini?')">
                            <i class="bi bi-trash"></i>
                        </a>
                    </td>
                </tr>
                <?php endforeach; ?>
            </tbody>
        </table>
    </div>
</div>

<!-- Security Logs -->
<div class="card p-4 mt-4">
    <h5 class="fw-bold mb-3">
        <i class="bi bi-shield-exclamation text-danger"></i> Security Logs
    </h5>
    <div class="table-responsive">
        <table class="table table-hover align-middle table-sm">
            <thead class="table-dark">
                <tr>
                    <th>Waktu</th>
                    <th>Event</th>
                    <th>Detail</th>
                    <th>IP Address</th>
                    <th>User</th>
                </tr>
            </thead>
            <tbody>
                <?php foreach ($securityLogs as $log): ?>
                <tr>
                    <td><small><?= $log['created_at'] ?></small></td>
                    <td>
                        <?php
                        $badgeClass = match($log['event_type']) {
                            'LOGIN_SUCCESS'           => 'bg-success',
                            'LOGIN_FAILED'            => 'bg-warning text-dark',
                            'BRUTE_FORCE_BLOCKED'     => 'bg-danger',
                            'SQL_INJECTION_ATTEMPT'   => 'bg-danger',
                            default                   => 'bg-secondary'
                        };
                        ?>
                        <span class="badge <?= $badgeClass ?>">
                            <?= $log['event_type'] ?>
                        </span>
                    </td>
                    <td><small><?= htmlspecialchars($log['detail'] ?? '-') ?></small></td>
                    <td><code><?= $log['ip_address'] ?></code></td>
                    <td><small><?= htmlspecialchars($log['user_name'] ?? 'Guest') ?></small></td>
                </tr>
                <?php endforeach; ?>
            </tbody>
        </table>
    </div>
</div>

<?php require_once __DIR__ . '/../templates/footer.php'; ?>