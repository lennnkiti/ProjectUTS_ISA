// =============================================================================
// MODUL UJI 1: Registrasi Pengguna Baru (User Registration)
// File       : tests/01_registration.spec.js
// Deskripsi  : Menguji alur registrasi pengguna, validasi input, serta pengujian
//              keamanan terhadap proteksi CSRF (Cross-Site Request Forgery).
// =============================================================================

const { test, expect } = require('@playwright/test');

test.describe('Fitur 1: Registrasi Pengguna Baru', () => {

  // Setiap sebelum tes, buka halaman registrasi
  test.beforeEach(async ({ page }) => {
    await page.goto('/auth/register');
  });

  // TC-REG-01: Registrasi Normal Berhasil (PASSED)
  test('TC-REG-01: Berhasil mendaftar akun baru dengan data valid', async ({ page }) => {
    const uniqueEmail = `tester_${Date.now()}@example.com`;

    // 1. Isi nama lengkap
    await page.fill('input[name="name"]', 'Budi Santoso');

    // 2. Isi email unik
    await page.fill('input[name="email"]', uniqueEmail);

    // 3. Isi password (minimal 8 karakter)
    await page.fill('input[name="password"]', 'Password123!');

    // 4. Isi konfirmasi password yang cocok
    await page.fill('input[name="confirm_password"]', 'Password123!');

    // 5. Klik tombol Daftar
    await page.click('button[type="submit"]');

    // 6. Verifikasi: Pesan sukses muncul dan form login ditampilkan
    await expect(page.locator('.alert-success')).toContainText('Registrasi berhasil, silakan login');
  });

  // TC-REG-02: Validasi Nilai Batas Panjang Password (PASSED)
  test('TC-REG-02: Gagal mendaftar jika password kurang dari 8 karakter (BVA)', async ({ page }) => {
    await page.fill('input[name="name"]', 'User Pendek');
    await page.fill('input[name="email"]', `pendek_${Date.now()}@example.com`);
    await page.fill('input[name="password"]', 'Pass123'); // Hanya 7 karakter
    await page.fill('input[name="confirm_password"]', 'Pass123');

    await page.click('button[type="submit"]');

    // Verifikasi: Sistem menolak dan memunculkan pesan error
    await expect(page.locator('.alert-danger')).toContainText('Password harus minimal 8 karakter');
  });

  // TC-REG-03: Pengujian Keamanan - Validasi Proteksi CSRF (EXPECTED FAIL / VULNERABLE)
  test('TC-REG-03 [SECURITY]: Form registrasi harus memiliki proteksi CSRF Token', async ({ page }) => {
    // Skenario Keamanan:
    // Standar keamanan web mensyaratkan setiap form pembuatan akun harus
    // dilengkapi dengan CSRF Token untuk mencegah serangan pendaftaran akun palsu otomatis.

    // 1. Cari elemen input tersembunyi dengan nama 'csrf_token'
    const csrfInput = page.locator('input[name="csrf_token"]');

    // 2. Ekspektasi Pengujian Keamanan: Input csrf_token harus ada dan memiliki nilai
    // KONDISI AKTUAL: Form registrasi aplikasi TIDAK memiliki csrf_token (Celah CSRF Vulnerability)
    await expect(csrfInput).toHaveCount(1, { timeout: 3000 });
  });

});
