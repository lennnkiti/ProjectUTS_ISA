// =============================================================================
// MODUL UJI 2: Autentikasi Pengguna & Proteksi Brute Force (Login & Rate Limit)
// File       : tests/02_login_bruteforce.spec.js
// Deskripsi  : Menguji login normal, validasi kredensial salah, dan mengekspos
//              celah cacat logika pada pembatasan percobaan login (Rate Limiting).
// =============================================================================

const { test, expect } = require('@playwright/test');
const { resetLoginAttempts, seedDefaultUsers } = require('./helpers/db');

test.describe('Fitur 2: Autentikasi Pengguna & Proteksi Brute Force', () => {

  test.beforeEach(async ({ page }) => {
    resetLoginAttempts();
    seedDefaultUsers();
    await page.goto('/auth/login');
  });

  // TC-LOG-01: Login Normal Pengguna Biasa Berhasil (PASSED)
  test('TC-LOG-01: User biasa berhasil login dengan kredensial valid', async ({ page }) => {
    // 1. Masukkan email dan password user
    await page.fill('input[name="email"]', 'user@example.com');
    await page.fill('input[name="password"]', 'password123');

    // 2. Klik tombol Login
    await page.click('button[type="submit"]');

    // 3. Verifikasi: Berhasil masuk ke dashboard user
    await expect(page).toHaveURL(/.*dashboard/);
    await expect(page.locator('body')).toContainText('Selamat datang');
  });

  // TC-LOG-02: Menampilkan Sisa Percobaan Saat Password Salah (PASSED)
  test('TC-LOG-02: Menampilkan peringatan dan sisa percobaan saat password salah', async ({ page }) => {
    await page.fill('input[name="email"]', 'user@example.com');
    await page.fill('input[name="password"]', 'passwordsalah');
    await page.click('button[type="submit"]');

    // Verifikasi: Muncul pesan error kesalahan password
    await expect(page.locator('.alert-danger')).toContainText('Email atau password salah');
  });

  // TC-LOG-03: Pengujian Keamanan - Verifikasi Penghentian Alur Saat Rate Limited (EXPECTED FAIL / VULNERABLE)
  test('TC-LOG-03 [SECURITY]: Sistem harus memutus eksekusi secara tuntas saat Rate Limited', async ({ page }) => {
    // Skenario Keamanan:
    // Saat pengguna atau penyerang gagal login sebanyak 5 kali, sistem harus mengunci
    // dan TIDAK BOLEH memproses input lebih lanjut ke database.

    // 1. Lakukan 5 kali percobaan login gagal berturut-turut untuk memicu limit
    for (let i = 0; i < 5; i++) {
      await page.fill('input[name="email"]', 'user@example.com');
      await page.fill('input[name="password"]', 'passwordKeliru123');
      await page.click('button[type="submit"]');
    }

    // 2. Pada percobaan ke-6, sistem seharusnya menampilkan pesan rate limit murni
    // KONDISI AKTUAL: Karena di Auth.php baris 45 tidak ada perintah 'return;',
    // eksekusi kode terus berjalan ke bawah (fall-through) sehingga pesan error bertabrakan
    // dan sistem tetap memproses verifikasi password!
    const errorAlert = page.locator('.alert-danger');
    await expect(errorAlert).toHaveText('Terlalu banyak percobaan login! Coba lagi dalam 15 menit!', { timeout: 3000 });
  });

});
