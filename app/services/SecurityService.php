<?php
// SecurityService.php — Security & Rate Limiting

class SecurityService {

    private PDO $db;

    public function __construct() {
        $this->db = Database::getInstance()->getConnection();
    }


    // RATE LIMITING — Brute Force Protection

    // Cek apakah IP sudah terlalu banyak gagal login
    public function isRateLimited(string $ip): bool {
        $maxAttempts = 5;
        $timeWindow  = 15 * 60; // 15 menit dalam detik

        $stmt = $this->db->prepare(
            'SELECT COUNT(*) FROM login_attempts 
                WHERE ip_address = ? 
                AND attempted_at > DATE_SUB(NOW(), INTERVAL ? SECOND)
                AND success = 0'
        );
        $stmt->execute([$ip, $timeWindow]);
        $attempts = $stmt->fetchColumn();

        return $attempts >= $maxAttempts;
    }

    // Catat percobaan login
    public function recordLoginAttempt(string $ip, string $email, bool $success): void {
        $stmt = $this->db->prepare(
            'INSERT INTO login_attempts (ip_address, email, success, attempted_at)
                VALUES (?, ?, ?, NOW())'
        );
        $stmt->execute([$ip, $email, $success ? 1 : 0]);
    }

    // Hitung sisa percobaan login
    public function getRemainingAttempts(string $ip): int {
        $maxAttempts = 5;
        $timeWindow  = 15 * 60;

        $stmt = $this->db->prepare(
            'SELECT COUNT(*) FROM login_attempts 
                WHERE ip_address = ? 
                AND attempted_at > DATE_SUB(NOW(), INTERVAL ? SECOND)
                AND success = 0'
        );
        $stmt->execute([$ip, $timeWindow]);
        $attempts = $stmt->fetchColumn();

        return max(0, $maxAttempts - $attempts);
    }

    // SQL INJECTION DETECTION
    public function detectSQLInjection(string $input): bool {
        $patterns = [
            '/(\bOR\b|\bAND\b)\s+[\w\s]*=[\w\s]*/i',
            '/--/',
            '/;/',
            '/\/\*.*\*\//i',
            '/\bUNION\b/i',
            '/\bSELECT\b/i',
            '/\bDROP\b/i',
            '/\bINSERT\b/i',
            '/\bDELETE\b/i',
            '/\bUPDATE\b/i',
        ];

        foreach ($patterns as $pattern) {
            if (preg_match($pattern, $input)) {
                $this->logSecurityEvent('SQL_INJECTION_ATTEMPT', $input);
                return true;
            }
        }
        return false;
    }

    // CSRF TOKEN
    public static function generateCSRFToken(): string {
        if (empty($_SESSION['csrf_token'])) {
            $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
        }
        return $_SESSION['csrf_token'];
    }

    public static function validateCSRFToken(string $token): bool {
        if (empty($_SESSION['csrf_token'])) {
            return false;
        }
        return hash_equals($_SESSION['csrf_token'], $token);
    }

    // SECURITY EVENT LOGGING
    public function logSecurityEvent(string $eventType, string $detail = ''): void {
        $ip        = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
        $userAgent = $_SERVER['HTTP_USER_AGENT'] ?? 'unknown';
        $userId    = $_SESSION['user_id'] ?? null;

        $stmt = $this->db->prepare(
            'INSERT INTO security_logs (event_type, detail, ip_address, user_agent, user_iduser, created_at)
                VALUES (?, ?, ?, ?, ?, NOW())'
        );
        $stmt->execute([$eventType, $detail, $ip, $userAgent, $userId]);
    }

    // Ambil semua security logs (untuk admin)
    public function getSecurityLogs(int $limit = 50): array {
        $stmt = $this->db->prepare(
            'SELECT sl.*, u.name as user_name 
                FROM security_logs sl
                LEFT JOIN user u ON sl.user_iduser = u.iduser
                ORDER BY sl.created_at DESC
                LIMIT ?'
        );
        $stmt->execute([$limit]);
        return $stmt->fetchAll();
    }
}