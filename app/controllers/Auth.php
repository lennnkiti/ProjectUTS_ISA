<?php
// ========== Controller untuk Authentication (Login & Register) ==========

class auth extends Controller {
    private object $userModel;

    public function __construct() {
        $this -> userModel = $this -> model('User_model');
    }

    // Default -> redirect ke login
    public function index(): void {
        $this -> redirect('auth/login');
    }

    // ========= Login =========
    public function login(): void {
        // jika udah login, lgsg masuk dashboard
        if (isset($_SESSION['user_id'])) {
            $this -> redirect('dashboard');
        }

        // Load Security Services
        require_once __DIR__ . '/../services/SecurityService.php';
        $security= new SecurityService();

        $ip = $_SERVER['REMOTE_ADDR'];

        if($_SERVER['REQUEST_METHOD'] === 'POST') {
            $email = trim($_POST['email'] ?? '');
            $password = trim($_POST['password'] ?? '');

            // Cek CSRF Token
            if(!SecurityService::validateCSRFToken($_POST['csrf_token'] ?? '')) {
                $this->view('auth/login', ['error' => 'Invalid Request!']);
                return;
            }

            //Cek Rate Limiting
            if($security->isRateLimited($ip)) {
                $security->logSecurityEvent('BRUT_FORCE_BLOCKED', "Email: $email");
                $this->view('auth/login', [
                    'error' => 'Terlalu banyak percobaan login! Coba lagi dalam 15 menit!'
                ]);
            }

            // Deteksi SQL Injection
            if($security->detectSQLInjection($email) || $security->detectSQLInjection($password)) {
                $security->logSecurityEvent('SQL_INJECTION_ATTEMP', "Email: $email");
                $this->view('auth/login', [
                    'error' => 'Input tidak valid!'
                ]);
            }

            // Validasi input tidak kosong
            if (empty($email) || empty($password)) {
                $this -> view('auth/login', [
                    'error' => 'Email dan password harus diisi'
                ]);
                return;
            }

            // cari user di database
            $user = $this -> userModel -> getUserByEmail($email);

            // verifikasi password dgn bcrypt
            if ($user && password_verify($password, $user['password'])) {
                // set session
                $_SESSION['user_id'] = $user['iduser'];
                $_SESSION['user_name'] = $user['name'];
                $_SESSION['user_emaol'] = $user['email'];
                $_SESSION['user_role'] = $user['role'];

                // Redirect berdasarkan role
                if ($user['role'] === 'admin') {
                    $this -> redirect('dashboard/admin');
                } else {
                    $this -> redirect('dashboard');
                }
            } else {
                // gagal login
                $security->recordLoginAttempt($ip, $email, false);
                $security->logSecurityEvent('LOGIN_FAILED', "Email: $email");

                $remaining = $security->getRemainingAttempts($ip);
                $this -> view('auth/login', [
                    'error' => "Email atau password salah! Sisa percobaan: $remaining"
                ]);
            }
        } else {
            $this -> view('auth/login', []);
        }
    }

    // ========= Register =========
    public function register(): void {
        if(isset($_SESSION['user_id'])) {
            $this -> redirect('dashboard');
        }

        if($_SERVER['REQUEST_METHOD'] === 'POST') {
            $name = trim($_POST['name'] ?? '');
            $email = trim($_POST['email'] ?? '');
            $password = trim($_POST['password'] ?? '');
            $confirm = trim($_POST['confirm_password'] ?? '');

            // Validasi
            $error = null;

            if (empty($name) || empty($email) || empty($password)) {
                $error = 'Semua field harus diisi';
            } else if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
                $error = 'Format email tidak valid';
            } else if (strlen($password) < 8) {
                $error = 'Password harus minimal 8 karakter';
            } else if ($password !== $confirm) {
                $error = 'Password dan konfirmasi tidak cocok';
            } else if ($this -> userModel -> emailExists($email)) {
                $error = 'Email sudah terdaftar';
            }

            if($error) {
                $this -> view ('auth/register', [
                    'error' => $error,
                    'old' => ['name' => $name, 'email' => $email]
                ]);
                return;
            }

            // Simpan user baru
            if($this -> userModel -> createUser($name, $email, $password)) {
                $this -> view('auth/login', [
                    'success' => 'Registrasi berhasil, silakan login'
                ]);
            } else {
                $this -> view('auth/register', [
                    'error' => 'Gagal menyimpan data, coba lagi'
                ]);
            }
        } else {
            $this -> view('auth/register', []);
        }
    }

    // ========= Logout =========
    public function logout(): void {
        session_destroy();
        $this -> redirect('auth/login');
    }

    // Refresh session - dipanggil via AJAX dari warning model
    public function refresh(): void {
        if(isset($_SESSION['user_id'])) {
            $_SESSION['last_activity'] = time();
            http_response_code(200);
            echo json_encode(['status' => 'ok']);
        } else {
            http_response_code(401);
            echo json_encode(['status' => 'expired']);
        }
        exit();
    }
}
?>