<?php
class Dashboard extends Controller {
    public function __construct() {
        $this->requireLogin();
    }

    public function index(): void {
        $this->view('dashboard/index', [
            'title' => 'Dashboard - ' . APP_NAME,
            'currentPage' => 'dashboard'
        ]);
    }

    public function admin(): void {
        $this ->requireAdmin();
        $this->view('dashboard/admin', [
            'title' => 'Admin Panel - ' . APP_NAME,
            'currentPage' => 'admin'
        ]);
    }
}
?>