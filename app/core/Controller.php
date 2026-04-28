<?php
// ================ Base Controller ================

class Controller {
    // load view
    protected function view(string $view, array $data = []) {
        // Extract array $data menjadi variabel
        extract($data);

        $viewPath = realpath(__DIR__ . '/../views/' . $view . '.php');

        if (!$viewPath || !file_exists($viewPath)) {
            die('View tidak ditemukan: ' . $viewPath);
        }

        require_once $viewPath;       
    }

    // load model
    protected function model(string $modelName): object {
            $modelPath = __DIR__ . '/../models/' . $modelName . '.php';
            
            if (!file_exists($modelPath)) {
                die('Model tidak ditemukan: ' . $modelPath);
            }

            require_once $modelPath;
            return new $modelName();
    }

    // redirect ke URL tertentu
    protected function redirect(string $url): void {
        header('Location: '. APP_URL . '/'.$url);
        exit();
    }

    // cek user sudah login?
    protected function requireLogin(): void {
        if (!isset($_SESSION['user_id'])) {
            $this->redirect('auth/login');
        }
    }

    // cek apakah user admin?
    protected function requireAdmin(): void {
        $this ->requireLogin(); // Pastikan sudah login dulu
        if($_SESSION['user_role'] !== 'admin') {
            $this -> redirect ('dashboard');
        }
    }
}

?>