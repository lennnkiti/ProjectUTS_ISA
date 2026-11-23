// =============================================================================
// MODUL UJI 7: Panel Administrator & Least Privilege (Admin Panel & Security)
// File       : tests/07_admin_and_security.spec.js
// Deskripsi  : Menguji hak akses admin, data masking, serta mengekspos cacat
//              antarmuka di mana tombol download admin memicu fatal crash die().
// =============================================================================

const { test, expect } = require('@playwright/test');
const path = require('path');
const { resetLoginAttempts, seedDefaultUsers } = require('./helpers/db');

test.describe('Fitur 7: Panel Administrator, Least Privilege & Data Masking', () => {

  test.beforeEach(async ({ page }) => {
    resetLoginAttempts();
    seedDefaultUsers();
    // 1. Pastikan user biasa mengunggah file terlebih dahulu
    await page.goto('/auth/login');
    await page.fill('input[name="email"]', 'user@example.com');
    await page.fill('input[name="password"]', 'password123');
    await page.click('button[type="submit"]');
    await page.waitForURL(/.*dashboard/);

    await page.goto('/filehandler/upload');
    const filePath = path.join(__dirname, 'fixtures', 'sample_doc.txt');
    await page.setInputFiles('input[type="file"]', filePath);
    await page.click('button[type="submit"]');
    await page.waitForURL(/.*dashboard/);

    // 2. Logout dari user
    await page.goto('/auth/logout');

    // 3. Login sebagai administrator
    await page.goto('/auth/login');
    await page.fill('input[name="email"]', 'admin@example.com');
    await page.fill('input[name="password"]', 'password123');
    await page.click('button[type="submit"]');
    await page.waitForURL(/.*dashboard\/admin/);
  });

  // TC-ADM-01: Admin Melihat Statistik & Data Masking (PASSED)
  test('TC-ADM-01: Administrator berhasil masuk panel dan sistem menerapkan Data Masking', async ({ page }) => {
    // 1. Verifikasi header Admin Panel
    await expect(page.locator('h4')).toContainText('Admin Panel');

    // 2. Verifikasi Data Masking: Email pengguna disensor dengan bintang
    const emailCell = page.locator('table').first().locator('tbody tr td').nth(2);
    await expect(emailCell).toContainText('***');
  });

  // TC-ADM-02: Pengujian Cacat UI & Logika - Tombol Download Admin Merusak Alur (EXPECTED FAIL / BROKEN)
  test('TC-ADM-02 [UI DEFECT]: Antarmuka admin tidak boleh menyajikan tombol unduh yang memicu fatal error die()', async ({ page }) => {
    // Skenario Mutu / Fungsional:
    // Prinsip Least Privilege menyatakan admin tidak boleh mengunduh file user.
    // Namun antarmuka di views/dashboard/admin.php baris 140 justru merender tombol hijau 'Download'!
    // Ketika tombol itu diklik, sistem mengeksekusi die('Anda tidak boleh membaca file user!')
    // yang membunuh aplikasi dan merusak pengalaman pengguna.

    // 1. Cari tombol download di tabel berkas admin
    const adminDownloadBtn = page.locator('a.btn-success i.bi-download').first();

    // 2. Ekspektasi Mutu: Tombol unduh file user TIDAK BOLEH muncul pada antarmuka admin
    // KONDISI AKTUAL (DEFECT): Tombol download tetap dirender dan jika diklik mematikan aplikasi!
    await expect(adminDownloadBtn).toHaveCount(0, { timeout: 3000 });
  });

});
