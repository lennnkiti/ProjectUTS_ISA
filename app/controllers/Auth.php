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

        if($_SERVER['REQUEST_METHOD'] === 'POST') {
            $email = trim($_POST['email'] ?? '');
            $password = trim($_POST['password'] ?? '');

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
                $this -> view('auth/login', [
                    'error' => 'Email atau password salah'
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
}
?>