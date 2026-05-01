<?php
require_once __DIR__ . '/../models/File_model.php';

class Report extends Controller {
    private object $fileModel;

    public function __construct() {
        $this->requireLogin();
        $this->fileModel = $this->model('File_model');
    }

    public function exportPdf(): void{
        // Admin export semua file, user export filenya sendiri
        if ($_SESSION['user_role'] === 'admin') {
            $files = $this->fileModel->getAllFiles();
            $title = 'Laporan Semua File - ' .  APP_NAME;
        } else {
            $files = $this->fileModel->getFilesByUser($_SESSION['user_id']);
            $title = 'Laporan File Saya - ' . APP_NAME;
        }

        $pdf = new TCPDF('L', 'mm', 'A4', true, 'UTF-8');

        // Metadata PDF
        $pdf->SetCreator(APP_NAME);
        $pdf->SetAuthor($_SESSION['user_name']);
        $pdf->SetTitle($title);

        // Hapus header & footer default
        $pdf->setPrintHeader(false);
        $pdf->setPrintFooter(false);

        $pdf->setMargins(15,15,15);
        $pdf->AddPage();

        // HEADER LAPORAN
        $pdf->SetFont('helvetica', 'B', 18);
        $pdf->SetTextColor(13, 110, 253);
        $pdf->Cell(0, 12, APP_NAME, 0, 1, 'C');

        $pdf->SetFont('helvetica', 'B', 13);
        $pdf->SetTextColor(0, 0, 0);
        $pdf->Cell(0, 8, $title, 0, 1, 'C');

        $pdf->SetFont('helvetica', '', 10);
        $pdf->SetTextColor(100, 100, 100);
        $pdf->Cell(0, 6, 'Digenerate pada: ' . date('d F Y, H:i:s') . ' WIB', 0, 1, 'C');
        $pdf->Cell(0, 6, 'Oleh: ' . $_SESSION['user_name'] . ' (' . $_SESSION['user_role'] . ')', 0, 1, 'C');

        $pdf->Ln(5);

        // GARIS PEMISAH
        $pdf->SetDrawColor(0, 0, 0);
        $pdf->SetLineWidth(0.8);
        $pdf->Line(15, $pdf->GetY(), 282, $pdf->GetY());
        $pdf->Ln(5);

        // TABEL
        $pdf->SetFont('helvetica', 'B', 10);
        $pdf->SetFillColor(13, 110, 253);
        $pdf->SetTextColor(255, 255, 255);

        // Header tabel
        if ($_SESSION['user_role'] === 'admin') {
            $pdf->Cell(8,  9, 'No',          1, 0, 'C', true);
            $pdf->Cell(60, 9, 'Nama File',   1, 0, 'C', true);
            $pdf->Cell(35, 9, 'Pemilik',     1, 0, 'C', true);
            $pdf->Cell(80, 9, 'Hash SHA-256',1, 0, 'C', true);
            $pdf->Cell(40, 9, 'Nama Enkripsi',1, 0, 'C', true);
            $pdf->Cell(42, 9, 'Tanggal Upload',1, 1, 'C', true);
        } else {
            $pdf->Cell(8,  9, 'No',           1, 0, 'C', true);
            $pdf->Cell(80, 9, 'Nama File',    1, 0, 'C', true);
            $pdf->Cell(100, 9, 'Hash SHA-256',1, 0, 'C', true);
            $pdf->Cell(45, 9, 'Nama Enkripsi',1, 0, 'C', true);
            $pdf->Cell(32, 9, 'Tanggal',      1, 1, 'C', true);
        }

        // Isi tabel
        $pdf->SetFont('helvetica', '', 8);
        $pdf->SetTextColor(0, 0, 0);

        foreach ($files as $i => $file) {
            $bg = ($i % 2 === 0);
            if ($bg) {
                $pdf->SetFillColor(240, 245, 255);
            } else {
                $pdf->SetFillColor(255, 255, 255);
            }

            if ($_SESSION['user_role'] === 'admin') {
                $pdf->Cell(8,  8, $i + 1,                              1, 0, 'C', $bg);
                $pdf->Cell(60, 8, $file['original_name'],              1, 0, 'L', $bg);
                $pdf->Cell(35, 8, $file['owner_name'] ?? '-',          1, 0, 'L', $bg);
                $pdf->Cell(80, 8, $file['file_hash'],                  1, 0, 'L', $bg);
                $pdf->Cell(40, 8, $file['encrypted_name'],             1, 0, 'L', $bg);
                $pdf->Cell(42, 8, $file['uploaded_at'],                1, 1, 'C', $bg);
            } else {
                $pdf->Cell(8,  8, $i + 1,                              1, 0, 'C', $bg);
                $pdf->Cell(80, 8, $file['original_name'],              1, 0, 'L', $bg);
                $pdf->Cell(100, 8, $file['file_hash'],                 1, 0, 'L', $bg);
                $pdf->Cell(45, 8, $file['encrypted_name'],             1, 0, 'L', $bg);
                $pdf->Cell(32, 8, $file['uploaded_at'],                1, 1, 'C', $bg);
            }
        }

        // FOOTER LAPORAN
        $pdf->Ln(8);
        $pdf->SetDrawColor(0, 0, 0);
        $pdf->Line(15, $pdf->GetY(), 282, $pdf->GetY());
        $pdf->Ln(4);

        $pdf->SetFont('helvetica', 'I', 9);
        $pdf->SetTextColor(100, 100, 100);
        $pdf->Cell(0, 6, 'Total: ' . count($files) . ' file | Dokumen ini digenerate otomatis oleh ' . APP_NAME, 0, 1, 'C');
        $pdf->Cell(0, 6, 'Information Security and Assurance - Universitas Surabaya', 0, 1, 'C');

        // Output PDF
        $filename = 'laporan_' . strtolower($_SESSION['user_role']) . '_' . date('Ymd_His') . '.pdf';
        $pdf->Output($filename, 'D'); // D = Download
        exit();
    }
}
?>