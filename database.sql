-- Skema Database untuk Secure File Sharing System (UTS ISA)
CREATE DATABASE IF NOT EXISTS `isa_uts`;
USE `isa_uts`;

-- Tabel User
CREATE TABLE IF NOT EXISTS `user` (
  `iduser` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(100) NOT NULL,
  `email` VARCHAR(100) NOT NULL UNIQUE,
  `password` VARCHAR(255) NOT NULL,
  `role` ENUM('admin', 'user') DEFAULT 'user',
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Tabel Files
CREATE TABLE IF NOT EXISTS `files` (
  `idfiles` INT AUTO_INCREMENT PRIMARY KEY,
  `iduser` INT NOT NULL,
  `original_name` VARCHAR(255) NOT NULL,
  `encrypted_name` VARCHAR(255) NOT NULL,
  `file_hash` VARCHAR(64) NOT NULL,
  `encryption_iv` VARCHAR(64) NOT NULL,
  `uploaded_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`iduser`) REFERENCES `user`(`iduser`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Tabel Shared Link
CREATE TABLE IF NOT EXISTS `shared_link` (
  `idshared_link` INT AUTO_INCREMENT PRIMARY KEY,
  `idfiles` INT NOT NULL,
  `token` VARCHAR(64) NOT NULL UNIQUE,
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `expired_at` DATETIME NOT NULL,
  FOREIGN KEY (`idfiles`) REFERENCES `files`(`idfiles`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Tabel Security Logs
CREATE TABLE IF NOT EXISTS `security_logs` (
  `idsecurity_logs` INT AUTO_INCREMENT PRIMARY KEY,
  `event_type` VARCHAR(50) NOT NULL,
  `detail` TEXT DEFAULT NULL,
  `ip_address` VARCHAR(45) NOT NULL,
  `user_agent` TEXT DEFAULT NULL,
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Tabel Login Attempts (Rate Limiting)
CREATE TABLE IF NOT EXISTS `login_attempts` (
  `idlogin_attempts` INT AUTO_INCREMENT PRIMARY KEY,
  `ip_address` VARCHAR(45) NOT NULL,
  `email` VARCHAR(100) NOT NULL,
  `success` TINYINT(1) DEFAULT 0,
  `attempted_at` DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Seeder Akun Uji Awal (Password: password123 di-hash dengan Bcrypt)
INSERT INTO `user` (`iduser`, `name`, `email`, `password`, `role`)
VALUES 
(1, 'Administrator ISA', 'admin@example.com', '$2y$12$XwFp8H12ywDfbJextgshL.82aitpenrycKJM5/Q.bD7vKp2/Zne16', 'admin'),
(2, 'User Pengguna', 'user@example.com', '$2y$12$XwFp8H12ywDfbJextgshL.82aitpenrycKJM5/Q.bD7vKp2/Zne16', 'user')
ON DUPLICATE KEY UPDATE `password` = VALUES(`password`);
