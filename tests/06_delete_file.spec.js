// =============================================================================
// MODUL UJI 6: Penghapusan Berkas & Pembersihan Disk (File Deletion & CSRF)
// File       : tests/06_delete_file.spec.js
// Deskripsi  : Menguji alur penghapusan berkas, serta membuktikan celah keamanan
//              CSRF Arbitrary File Deletion akibat penggunaan HTTP GET tanpa proteksi.
// =============================================================================

const { test, expect } = require('@playwright/test');
const path = require('path');
const { resetLoginAttempts, seedDefaultUsers } = require('./helpers/db');

test.describe('Fitur 6: Penghapusan Berkas & Pembersihan Disk', () => {

  test.beforeEach(async ({ page }) => {
    resetLoginAttempts();
    seedDefaultUsers();
    // Login dan upload berkas uji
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
  });

  // TC-DEL-01: Penghapusan Berkas Normal oleh Pemilik (PASSED)
  test('TC-DEL-01: Pemilik berkas berhasil menghapus berkas miliknya dari dashboard', async ({ page }) => {
    // 1. Terima dialog konfirmasi browser secara otomatis
    page.on('dialog', async (dialog) => {
      await dialog.accept();
    });

    // 2. Klik tombol Hapus pada baris berkas
    await page.locator('a[href*="/filehandler/delete/"]').first().click();

    // 3. Verifikasi: Berhasil kembali ke dashboard
    await expect(page).toHaveURL(/.*dashboard/);
  });

  // TC-DEL-02: Pengujian Keamanan - Proteksi CSRF pada Penghapusan Berkas (EXPECTED FAIL / VULNERABLE)
  test('TC-DEL-02 [SECURITY]: Aksi penghapusan berkas harus dilindungi dari serangan CSRF via HTTP GET', async ({ request, page }) => {
    // Skenario Keamanan OWASP:
    // Aksi penghapusan data krusial TIDAK BOLEH dilakukan menggunakan metode HTTP GET polos
    // tanpa token CSRF, karena penyerang dapat menipu browser korban dengan tag <img src="/delete/id">.

    // 1. Ambil URL tombol hapus dari antarmuka
    const deleteLink = await page.locator('a[href*="/filehandler/delete/"]').first().getAttribute('href');

    // 2. Eksekusi permintaan GET langsung tanpa menyertakan CSRF Token
    const response = await page.goto(deleteLink);

    // 3. Ekspektasi Keamanan: Sistem seharusnya MENOLAK aksi penghapusan via HTTP GET
    // (misalnya mengembalikan status 405 Method Not Allowed atau 403 Forbidden).
    // KONDISI AKTUAL (CELAH CSRF): Sistem langsung menghapus file dan memberikan status 200/Redirect!
    expect(response.status()).toBe(405);
  });

});
