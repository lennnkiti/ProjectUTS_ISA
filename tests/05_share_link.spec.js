// =============================================================================
// MODUL UJI 5: Berbagi Tautan Aman & Akses Tamu (Secure Share Link & Guest Download)
// File       : tests/05_share_link.spec.js
// Deskripsi  : Menguji pembuatan tautan publik, serta mengekspos bug kritis
//              di mana tautan publik diblokir total oleh filter login global.
// =============================================================================

const { test, expect } = require('@playwright/test');
const path = require('path');
const { resetLoginAttempts, seedDefaultUsers } = require('./helpers/db');

test.describe('Fitur 5: Berbagi Tautan Aman (Public Secure Share Link)', () => {

  test.beforeEach(async ({ page }) => {
    resetLoginAttempts();
    seedDefaultUsers();
    // Login sebagai user
    await page.goto('/auth/login');
    await page.fill('input[name="email"]', 'user@example.com');
    await page.fill('input[name="password"]', 'password123');
    await page.click('button[type="submit"]');
    await page.waitForURL(/.*dashboard/);

    // Upload berkas jika belum ada
    await page.goto('/filehandler/upload');
    const filePath = path.join(__dirname, 'fixtures', 'sample_doc.txt');
    await page.setInputFiles('input[type="file"]', filePath);
    await page.click('button[type="submit"]');
    await page.waitForURL(/.*dashboard/);
  });

  // TC-SHR-01: Pembangkitan Tautan Berbagi Aman oleh Pemilik Berkas (PASSED)
  test('TC-SHR-01: Pemilik berkas berhasil menghasilkan tautan berbagi publik', async ({ page }) => {
    // 1. Ambil URL aksi share dan kunjungi langsung
    const shareLink = await page.locator('a[href*="/filehandler/share/"]').first().getAttribute('href');
    await page.goto(shareLink);

    // 2. Verifikasi: Notifikasi sukses muncul dan URL tautan berbagi ditampilkan
    await expect(page.locator('.alert-success:has-text("Shared link")')).toBeVisible();
    const shareLinkEl = page.locator('.alert-success a[target="_blank"]');
    await expect(shareLinkEl).toBeVisible();
  });

  // TC-SHR-02: Pengujian Fungsional Inti - Akses Unduh oleh Pengguna Tamu (EXPECTED FAIL / BROKEN)
  test('TC-SHR-02 [CRITICAL BROKEN]: Tamu publik tanpa login harus dapat mengunduh berkas via tautan berbagi', async ({ browser, page }) => {
    // Skenario Bisnis Utama:
    // Fitur 'Secure Shared Link' dibuat agar pengguna dapat membagikan berkas ke klien/pihak luar
    // TANPA mewajibkan penerima memiliki akun login di sistem.

    // 1. Buat tautan berbagi terlebih dahulu
    const shareLink = await page.locator('a[href*="/filehandler/share/"]').first().getAttribute('href');
    await page.goto(shareLink);
    await expect(page.locator('.alert-success:has-text("Shared link")')).toBeVisible();
    const shareLinkEl = page.locator('.alert-success a[target="_blank"]');
    const shareUrl = await shareLinkEl.getAttribute('href');

    // 2. Buka sesi browser BARU (sebagai TAMU tanpa cookie login)
    const guestContext = await browser.newContext();
    const guestPage = await guestContext.newPage();

    // 3. Tamu membuka tautan berbagi
    await guestPage.goto(shareUrl);

    // 4. Ekspektasi Fungsional: Tamu TIDAK BOLEH dipaksa masuk ke form login
    // KONDISI AKTUAL (FATAL DEFECT): FileHandler::__construct baris 11 memanggil
    // requireLogin() secara global, sehingga tamu langsung ditendang ke /auth/login (Fitur Rusak Total!)
    await expect(guestPage).not.toHaveURL(/.*auth\/login/);

    await guestContext.close();
  });

});
