// =============================================================================
// MODUL UJI 4: Pengunduhan Berkas & Verifikasi Integritas (Download & Integrity)
// File       : tests/04_download_integrity.spec.js
// Deskripsi  : Menguji pengunduhan berkas milik sendiri dengan dekripsi on-the-fly,
//              serta mengevaluasi penanganan galat saat berkas fisik corrupt/tampered.
// =============================================================================

const { test, expect } = require('@playwright/test');
const path = require('path');
const fs = require('fs');
const { resetLoginAttempts, seedDefaultUsers } = require('./helpers/db');

test.describe('Fitur 4: Pengunduhan Berkas & Verifikasi Integritas', () => {

  test.beforeEach(async ({ page }) => {
    resetLoginAttempts();
    seedDefaultUsers();
    // Login dan pastikan ada minimal 1 file terupload
    await page.goto('/auth/login');
    await page.fill('input[name="email"]', 'user@example.com');
    await page.fill('input[name="password"]', 'password123');
    await page.click('button[type="submit"]');
    await page.waitForURL(/.*dashboard/);

    // Upload file sampel
    await page.goto('/filehandler/upload');
    const filePath = path.join(__dirname, 'fixtures', 'sample_doc.txt');
    await page.setInputFiles('input[type="file"]', filePath);
    await page.click('button[type="submit"]');
    await page.waitForURL(/.*dashboard/);
  });

  // TC-DOW-01: Pengunduhan Berkas Sah Milik Sendiri (PASSED)
  test('TC-DOW-01: User berhasil mengunduh berkas miliknya sendiri dengan dekripsi otomatis', async ({ page }) => {
    // 1. Siapkan listener unduhan Playwright
    const [download] = await Promise.all([
      page.waitForEvent('download'),
      page.locator('a[href*="/filehandler/download/"]').first().click()
    ]);

    // 2. Simpan hasil unduhan ke file sementara
    const downloadPath = await download.path();
    const content = fs.readFileSync(downloadPath, 'utf8');

    // 3. Verifikasi: Isi file terdekripsi identik dengan teks asli
    expect(content).toContain('Dokumen Uji Rahasia SQT 2026');
  });

  // TC-DOW-02: Pengujian Robustness / Reliability - Penanganan Galat Integritas (EXPECTED FAIL / DEFECTIVE)
  test('TC-DOW-02 [RELIABILITY]: Sistem harus menangani galat integritas dengan pesan ramah tanpa mematikan aplikasi', async ({ page }) => {
    // Skenario Mutu / Keandalan:
    // Ketika integritas berkas terganggu (tampered / corrupt), sistem seharusnya me-redirect
    // user kembali ke dashboard dengan notifikasi flash ramah (Graceful Degradation).
    // KONDISI AKTUAL: FileHandler::download baris 141 mengeksekusi fungsi buntu die(...) mentah,
    // mematikan proses PHP dan merusak antarmuka web bagi pengguna.

    // 1. Manipulasi isi file fisik .enc yang baru diunggah di server
    const uploadDir = path.join(__dirname, '..', 'public', 'uploads');
    const files = fs.readdirSync(uploadDir).filter(f => f.endsWith('.enc'));
    if (files.length > 0) {
      const targetFile = path.join(uploadDir, files[files.length - 1]);
      fs.appendFileSync(targetFile, 'ILLEGAL_TAMPERING_BYTES');
    }

    // 2. Klik unduh pada file yang telah dimanipulasi
    await page.locator('a[href*="/filehandler/download/"]').first().click();

    // 3. Ekspektasi Mutu: Aplikasi tetap utuh dan menampilkan alert di dalam layout dashboard
    // Kondisi Aktual: Halaman mati seketika dengan pesan raw die()
    await expect(page.locator('.navbar')).toBeVisible({ timeout: 3000 });
  });

});
