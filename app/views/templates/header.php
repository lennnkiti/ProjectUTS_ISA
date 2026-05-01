<?php
$currentPage = $currentPage ?? '';
?>
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?= htmlspecialchars($title ?? APP_NAME) ?></title>


    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">

    <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" rel="stylesheet">

    <style>
        body { background-color: #f8f9fa;}
        .navbar-brand {font-weight: 700; letter-spacing: 1px;}
        .card { border: none; box-shadow: 0 2px 15px rgba(0,0,0,0.08);}

        .navbar {background-color: #0d6efd !important;}
        .navbar .nav-link {color: #ffffff !important}
        .navbar .nav-link:hover {color #cfe2ff !important}
        .navbar .nav-link.active {color: #ffffff !important; font-weight: 600;}
        .navbar-toggler {border-color: rgba(255,255,255,0.5) !important;}
        .dropdown-menu {background-color: #ffffff;}
        .dropdown-item {color: #212529 !important;}
    </style>
</head>
<body>
    <?php if (isset($_SESSION['user_id'])): ?>
    <nav class="navbar navbar-expand-lg navbar-dark bg-primnary mb-4">
        <div class="container">
            <a class="navbar-brand" href="<?= APP_URL ?>/dashboard">
                <i class="bi bi-shield-lock"></i> <?= APP_NAME ?>
            </a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="navMenu">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navMenu">
                <ul class="navbar-nav me-auto">
                    <li class="nav-item">
                        <a class="nav-link <?= $currentPage === 'dashboard' ? 'active' : '' ?>"
                            href="<?= APP_URL ?>/dashboard">
                            <i class="bi bi-house"></i> Dashboard
                        </a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link <?= $currentPage === 'upload' ? 'active' : '' ?>"
                            href="<?= APP_URL ?>/filehandler/upload">
                            <i class = "bi bi-upload"></i> Upload
                        </a>
                    </li>
                    <?php if($_SESSION['user_role'] === 'admin'): ?>
                    <li class="nav-item">
                        <a class="nav-link <?= $currentPage === 'admin' ? 'active' : '' ?>"
                            href="<?= APP_URL ?>/dashboard/admin">
                            <i class="bi bi-gear"></i> Admin Panel
                        </a>
                    </li>
                    <?php endif; ?>
                </ul>
                <ul class="navbar-nav ms-auto">
                    <li class="nav-item dropdown">
                        <a class="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">
                            <i class="bi bi-person-circle"></i>
                            <?= htmlspecialchars($_SESSION['user_name']) ?>\
                            <span class="badge bg-warning text-dark ms-1">
                                <?= $_SESSION['user_role'] ?>
                            </span>
                        </a>
                        <ul class="dropdown-menu dropdown-menu-end">
                            <li>
                                <a class="dropdown-item text-danger" href="<?= APP_URL ?>/auth/logout">
                                    <i class="bi bi-box-arrow-right"></i> Logout
                                </a>
                            </li>
                        </ul>
                    </li>
                </ul>
            </div>
        </div>
    </nav>
    <?php endif; ?>

    <div class="container">