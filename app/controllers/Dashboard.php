<?php
class Dashboard extends Controller {

    private object $fileModel;

    public function __construct() {
        $this->requireLogin();
        $this->fileModel = $this->model('File_model');
    }

    public function index(): void {
        $files = $this->fileModel->getFilesByUser($_SESSION['user_id']);

        // cek apakah ada shared link terbaru
        $sharedUrl = $_GET['shared'] ?? null;

        $this->view('dashboard/index', [
            'title' => 'Dashboard - ' . APP_NAME,
            'currentPage' => 'dashboard',
            'files' => $files,
            'sharedUrl' => $sharedUrl
        ]);
    }

    public function admin(): void {
        $this ->requireAdmin();

        require_once __DIR__ . '/../services/SecurityService.php';
        
        $fileModel = $this->model('File_model');
        $userModel = $this->model('User_model');
        $securityService = new SecurityService();

        $allFiles = $fileModel->getAllFiles();
        $allUsers = $userModel->getAllUsers();
        $securityLogs = $securityService->getSecurityLogs(50);

        $this->view('dashboard/admin', [
            'title' => 'Admin Panel - ' . APP_NAME,
            'currentPage' => 'admin',
            'allFiles' => $allFiles,
            'allUsers' => $allUsers,
            'securityLogs' => $securityLogs
        ]);
    }
}
?>