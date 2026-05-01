<?php
// ============================================
// VULNERABLE LOGIN — HANYA UNTUK DEMO SQL INJECTION
// JANGAN DIPAKAI DI PRODUCTION!
// ============================================

$pdo = new PDO('mysql:host=127.0.0.1;port=3306;dbname=isa_uts', 'root', 'rahasia_admin');

$message = '';
$query_shown = '';
$result_shown = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $email    = $_POST['email'];
    $password = $_POST['password'];

    // ❌ VULNERABLE — string langsung dimasukkan ke query tanpa sanitasi!
    $sql = "SELECT * FROM user WHERE email = '$email' AND password = '$password'";
    
    $query_shown = $sql;

    try {
        $stmt = $pdo->query($sql);
        $user = $stmt->fetch(PDO::FETCH_ASSOC);

        if ($user) {
            $message = "✅ LOGIN BERHASIL sebagai: " . $user['name'] . " (role: " . $user['role'] . ")";
            $result_shown = json_encode($user, JSON_PRETTY_PRINT);
        } else {
            $message = "❌ Login gagal!";
        }
    } catch (Exception $e) {
        $message = "SQL Error: " . $e->getMessage();
    }
}
?>
<!DOCTYPE html>
<html>
<head>
    <title>SQL Injection Demo — VULNERABLE</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body class="bg-dark text-white p-4">
    <div class="container">
        <div class="alert alert-danger">
            <h4>⚠️ HALAMAN INI SENGAJA DIBUAT VULNERABLE!</h4>
            <p>Hanya untuk keperluan demo SQL Injection. JANGAN dipakai di production!</p>
        </div>

        <div class="card bg-secondary p-4 mb-4">
            <h5>Login Form (Vulnerable Version)</h5>
            <form method="POST">
                <div class="mb-3">
                    <label>Email</label>
                    <input type="text" name="email" class="form-control" 
                           placeholder="Coba masukkan SQL injection di sini!">
                </div>
                <div class="mb-3">
                    <label>Password</label>
                    <input type="text" name="password" class="form-control">
                </div>
                <button type="submit" class="btn btn-danger">Login</button>
            </form>
        </div>

        <?php if ($query_shown): ?>
        <div class="card bg-black p-3 mb-3">
            <h6 class="text-warning">Query yang dieksekusi:</h6>
            <code class="text-success"><?= htmlspecialchars($query_shown) ?></code>
        </div>
        <?php endif; ?>

        <?php if ($message): ?>
        <div class="alert <?= str_contains($message, 'BERHASIL') ? 'alert-success' : 'alert-warning' ?>">
            <strong><?= $message ?></strong>
        </div>
        <?php endif; ?>

        <?php if ($result_shown): ?>
        <div class="card bg-black p-3">
            <h6 class="text-warning">Data yang bocor:</h6>
            <pre class="text-danger"><?= htmlspecialchars($result_shown) ?></pre>
        </div>
        <?php endif; ?>

        <!-- Cheat Sheet -->
        <div class="card bg-secondary p-4 mt-4">
            <h5>🎯 Cheat Sheet SQL Injection — Coba ini!</h5>
            <table class="table table-dark table-sm">
                <thead>
                    <tr>
                        <th>Payload (masukkan di field Email)</th>
                        <th>Password</th>
                        <th>Efek</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td><code>' OR 1=1-- </code></td>
                        <td><code>apapun</code></td>
                        <td>Login sebagai user pertama di DB</td>
                    </tr>
                    <tr>
                        <td><code>admin@securefilesharing.local'-- </code></td>
                        <td><code>apapun</code></td>
                        <td>Login tanpa tau password!</td>
                    </tr>
                    <tr>
                        <td><code>' OR role='admin'-- </code></td>
                        <td><code>apapun</code></td>
                        <td>Login sebagai admin!</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</body>
</html>