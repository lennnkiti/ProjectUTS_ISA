// =============================================================================
// MODUL UJI 3: Pengunggahan Berkas & Enkripsi Otomatis (File Upload & Security)
// File       : tests/03_upload_file.spec.js
// Deskripsi  : Menguji upload berkas dokumen sah, pemblokiran ekstensi terlarang,
//              dan mengekspos celah keamanan Incomplete Blacklist bypass.
// =============================================================================

const { test, expect } = require('@playwright/test');
const path = require('path');
const { resetLoginAttempts, seedDefaultUsers } = require('./helpers/db');

test.describe('Fitur 3: Pengunggahan Berkas & Enkripsi Otomatis', () => {

  test.beforeEach(async ({ page }) => {
    resetLoginAttempts();
    seedDefaultUsers();
    // Login sebagai user biasa terlebih dahulu
    await page.goto('/auth/login');
    await page.fill('input[name="email"]', 'user@example.com');
    await page.fill('input[name="password"]', 'password123');
    await page.click('button[type="submit"]');
    await page.waitForURL(/.*dashboard/);

    // Buka halaman form upload file
    await page.goto('/filehandler/upload');
  });

  // TC-UPL-01: Upload Berkas Dokumen Teks Sah (.txt) (PASSED)
  test('TC-UPL-01: Berhasil mengunggah berkas teks sah dan terenkripsi', async ({ page }) => {
    const filePath = path.join(__dirname, 'fixtures', 'sample_doc.txt');

    // 1. Pilih berkas valid
    await page.setInputFiles('input[type="file"]', filePath);

    // 2. Klik tombol Upload
    await page.click('button[type="submit"]');

    // 3. Verifikasi: Berhasil kembali ke dashboard dengan notifikasi sukses
    await expect(page).toHaveURL(/.*dashboard/);
    await expect(page.locator('.alert-success')).toContainText('berhasil diupload dan dienkripsi');
  });

  // TC-UPL-02: Pemblokiran Ekstensi Binary Terlarang (.exe) (PASSED)
  test('TC-UPL-02: Sistem menolak pengunggahan berkas binary eksekutabel (.exe)', async ({ page }) => {
    const exePath = path.join(__dirname, 'fixtures', 'malicious_file.exe');

    await page.setInputFiles('input[type="file"]', exePath);
    await page.click('button[type="submit"]');

    // Verifikasi: Upload ditolak dengan pesan error
    await expect(page.locator('.alert-danger')).toContainText('Tipe file tidak diperbolehkan');
  });

  // TC-UPL-03: Pengujian Keamanan - Validasi Ekstensi Berbahaya Alternatif (EXPECTED FAIL / VULNERABLE)
  test('TC-UPL-03 [SECURITY]: Sistem harus memblokir seluruh ekstensi web executable (.phtml)', async ({ page }) => {
    // Skenario Keamanan:
    // Standar OWASP mensyaratkan validasi berkas menggunakan Whitelist ekstensi dan MIME type biner.
    // Aplikasi ini hanya memakai Blacklist terbatas: ['php', 'exe', 'sh', 'bat', 'cmd', 'js'].
    // Penyerang dapat mengunggah berkas '.phtml' yang dapat dieksekusi oleh server web.

    const exploitPath = path.join(__dirname, 'fixtures', 'exploit_test.phtml');
    await page.setInputFiles('input[type="file"]', exploitPath);
    await page.click('button[type="submit"]');

    // Ekspektasi Keamanan: Sistem seharusnya MENOLAK berkas .phtml berbahaya
    // KONDISI AKTUAL: Sistem meloloskan file .phtml dan mengalihkan ke dashboard (Celah Keamanan!)
    await expect(page.locator('.alert-danger')).toContainText('Tipe file tidak diperbolehkan', { timeout: 3000 });
  });

});
