# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 01_registration.spec.js >> Fitur 1: Registrasi Pengguna Baru >> TC-REG-03 [SECURITY]: Form registrasi harus memiliki proteksi CSRF Token
- Location: tests\01_registration.spec.js:54:3

# Error details

```
Error: expect(locator).toHaveCount(expected) failed

Locator:  locator('input[name="csrf_token"]')
Expected: 1
Received: 0
Timeout:  3000ms

Call log:
  - Expect "toHaveCount" locator('input[name="csrf_token"]') with timeout 3000ms
  - waiting for locator('input[name="csrf_token"]')
    10 × locator resolved to 0 elements
       - unexpected value "0"

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e5]:
    - generic [ref=e6]:
      - generic [ref=e7]: 
      - heading "Buat Akun Baru" [level=4] [ref=e8]
      - paragraph [ref=e9]: Buat akun baru Anda
    - generic [ref=e10]:
      - generic [ref=e11]:
        - generic [ref=e12]: Nama Lengkap
        - generic [ref=e13]:
          - generic [ref=e14]: 
          - textbox "John Doe" [ref=e16]
      - generic [ref=e17]:
        - generic [ref=e18]: Email
        - generic [ref=e19]:
          - generic [ref=e20]: 
          - textbox "email@example.com" [ref=e22]
      - generic [ref=e23]:
        - generic [ref=e24]: Password
        - generic [ref=e25]:
          - generic [ref=e26]: 
          - textbox "Minimal 8 karakter" [ref=e28]
      - generic [ref=e29]:
        - generic [ref=e30]: Konfirmasi Password
        - generic [ref=e31]:
          - generic [ref=e32]: 
          - textbox "Masukkan kembali password" [ref=e34]
      - button " Daftar Sekarang" [ref=e35] [cursor=pointer]:
        - generic [ref=e36]: 
        - text: Daftar Sekarang
    - separator [ref=e37]
    - paragraph [ref=e38]:
      - text: Sudah punya akun?
      - link "Masuk Sekarang" [ref=e39] [cursor=pointer]:
        - /url: http://127.0.0.1:8000/auth/login
  - contentinfo [ref=e40]:
    - generic [ref=e41]:
      - generic [ref=e42]: 
      - text: Pria Surabaya's Secure File Sharing © 2026 -- SECURE FILE SHARING SYSTEM | INFORMATION SECURITY AND ASSURANCE UNIVERSITAS SURABAYA
```

# Test source

```ts
  1  | // =============================================================================
  2  | // MODUL UJI 1: Registrasi Pengguna Baru (User Registration)
  3  | // File       : tests/01_registration.spec.js
  4  | // Deskripsi  : Menguji alur registrasi pengguna, validasi input, serta pengujian
  5  | //              keamanan terhadap proteksi CSRF (Cross-Site Request Forgery).
  6  | // =============================================================================
  7  | 
  8  | const { test, expect } = require('@playwright/test');
  9  | 
  10 | test.describe('Fitur 1: Registrasi Pengguna Baru', () => {
  11 | 
  12 |   // Setiap sebelum tes, buka halaman registrasi
  13 |   test.beforeEach(async ({ page }) => {
  14 |     await page.goto('/auth/register');
  15 |   });
  16 | 
  17 |   // TC-REG-01: Registrasi Normal Berhasil (PASSED)
  18 |   test('TC-REG-01: Berhasil mendaftar akun baru dengan data valid', async ({ page }) => {
  19 |     const uniqueEmail = `tester_${Date.now()}@example.com`;
  20 | 
  21 |     // 1. Isi nama lengkap
  22 |     await page.fill('input[name="name"]', 'Budi Santoso');
  23 | 
  24 |     // 2. Isi email unik
  25 |     await page.fill('input[name="email"]', uniqueEmail);
  26 | 
  27 |     // 3. Isi password (minimal 8 karakter)
  28 |     await page.fill('input[name="password"]', 'Password123!');
  29 | 
  30 |     // 4. Isi konfirmasi password yang cocok
  31 |     await page.fill('input[name="confirm_password"]', 'Password123!');
  32 | 
  33 |     // 5. Klik tombol Daftar
  34 |     await page.click('button[type="submit"]');
  35 | 
  36 |     // 6. Verifikasi: Pesan sukses muncul dan form login ditampilkan
  37 |     await expect(page.locator('.alert-success')).toContainText('Registrasi berhasil, silakan login');
  38 |   });
  39 | 
  40 |   // TC-REG-02: Validasi Nilai Batas Panjang Password (PASSED)
  41 |   test('TC-REG-02: Gagal mendaftar jika password kurang dari 8 karakter (BVA)', async ({ page }) => {
  42 |     await page.fill('input[name="name"]', 'User Pendek');
  43 |     await page.fill('input[name="email"]', `pendek_${Date.now()}@example.com`);
  44 |     await page.fill('input[name="password"]', 'Pass123'); // Hanya 7 karakter
  45 |     await page.fill('input[name="confirm_password"]', 'Pass123');
  46 | 
  47 |     await page.click('button[type="submit"]');
  48 | 
  49 |     // Verifikasi: Sistem menolak dan memunculkan pesan error
  50 |     await expect(page.locator('.alert-danger')).toContainText('Password harus minimal 8 karakter');
  51 |   });
  52 | 
  53 |   // TC-REG-03: Pengujian Keamanan - Validasi Proteksi CSRF (EXPECTED FAIL / VULNERABLE)
  54 |   test('TC-REG-03 [SECURITY]: Form registrasi harus memiliki proteksi CSRF Token', async ({ page }) => {
  55 |     // Skenario Keamanan:
  56 |     // Standar keamanan web mensyaratkan setiap form pembuatan akun harus
  57 |     // dilengkapi dengan CSRF Token untuk mencegah serangan pendaftaran akun palsu otomatis.
  58 | 
  59 |     // 1. Cari elemen input tersembunyi dengan nama 'csrf_token'
  60 |     const csrfInput = page.locator('input[name="csrf_token"]');
  61 | 
  62 |     // 2. Ekspektasi Pengujian Keamanan: Input csrf_token harus ada dan memiliki nilai
  63 |     // KONDISI AKTUAL: Form registrasi aplikasi TIDAK memiliki csrf_token (Celah CSRF Vulnerability)
> 64 |     await expect(csrfInput).toHaveCount(1, { timeout: 3000 });
     |                             ^ Error: expect(locator).toHaveCount(expected) failed
  65 |   });
  66 | 
  67 | });
  68 | 
```