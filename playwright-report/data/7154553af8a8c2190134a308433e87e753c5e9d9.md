# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 02_login_bruteforce.spec.js >> Fitur 2: Autentikasi Pengguna & Proteksi Brute Force >> TC-LOG-03 [SECURITY]: Sistem harus memutus eksekusi secara tuntas saat Rate Limited
- Location: tests\02_login_bruteforce.spec.js:44:3

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: locator('.alert-danger')
Timeout: 3000ms
- Expected  - 1
+ Received  + 4

- Terlalu banyak percobaan login! Coba lagi dalam 15 menit!
+
+                     
+                     Email atau password salah! Sisa percobaan: 0                    
+                 

Call log:
  - Expect "toHaveText" locator('.alert-danger') with timeout 3000ms
  - waiting for locator('.alert-danger')
    10 × locator resolved to <div class="alert alert-danger alert-dismissible fade show">…</div>
       - unexpected value "
                    
                    Email atau password salah! Sisa percobaan: 0                    
                "

```

```yaml
- text: " Email atau password salah! Sisa percobaan: 0"
- button
```

# Test source

```ts
  1  | // =============================================================================
  2  | // MODUL UJI 2: Autentikasi Pengguna & Proteksi Brute Force (Login & Rate Limit)
  3  | // File       : tests/02_login_bruteforce.spec.js
  4  | // Deskripsi  : Menguji login normal, validasi kredensial salah, dan mengekspos
  5  | //              celah cacat logika pada pembatasan percobaan login (Rate Limiting).
  6  | // =============================================================================
  7  | 
  8  | const { test, expect } = require('@playwright/test');
  9  | const { resetLoginAttempts, seedDefaultUsers } = require('./helpers/db');
  10 | 
  11 | test.describe('Fitur 2: Autentikasi Pengguna & Proteksi Brute Force', () => {
  12 | 
  13 |   test.beforeEach(async ({ page }) => {
  14 |     resetLoginAttempts();
  15 |     seedDefaultUsers();
  16 |     await page.goto('/auth/login');
  17 |   });
  18 | 
  19 |   // TC-LOG-01: Login Normal Pengguna Biasa Berhasil (PASSED)
  20 |   test('TC-LOG-01: User biasa berhasil login dengan kredensial valid', async ({ page }) => {
  21 |     // 1. Masukkan email dan password user
  22 |     await page.fill('input[name="email"]', 'user@example.com');
  23 |     await page.fill('input[name="password"]', 'password123');
  24 | 
  25 |     // 2. Klik tombol Login
  26 |     await page.click('button[type="submit"]');
  27 | 
  28 |     // 3. Verifikasi: Berhasil masuk ke dashboard user
  29 |     await expect(page).toHaveURL(/.*dashboard/);
  30 |     await expect(page.locator('body')).toContainText('Selamat datang');
  31 |   });
  32 | 
  33 |   // TC-LOG-02: Menampilkan Sisa Percobaan Saat Password Salah (PASSED)
  34 |   test('TC-LOG-02: Menampilkan peringatan dan sisa percobaan saat password salah', async ({ page }) => {
  35 |     await page.fill('input[name="email"]', 'user@example.com');
  36 |     await page.fill('input[name="password"]', 'passwordsalah');
  37 |     await page.click('button[type="submit"]');
  38 | 
  39 |     // Verifikasi: Muncul pesan error kesalahan password
  40 |     await expect(page.locator('.alert-danger')).toContainText('Email atau password salah');
  41 |   });
  42 | 
  43 |   // TC-LOG-03: Pengujian Keamanan - Verifikasi Penghentian Alur Saat Rate Limited (EXPECTED FAIL / VULNERABLE)
  44 |   test('TC-LOG-03 [SECURITY]: Sistem harus memutus eksekusi secara tuntas saat Rate Limited', async ({ page }) => {
  45 |     // Skenario Keamanan:
  46 |     // Saat pengguna atau penyerang gagal login sebanyak 5 kali, sistem harus mengunci
  47 |     // dan TIDAK BOLEH memproses input lebih lanjut ke database.
  48 | 
  49 |     // 1. Lakukan 5 kali percobaan login gagal berturut-turut untuk memicu limit
  50 |     for (let i = 0; i < 5; i++) {
  51 |       await page.fill('input[name="email"]', 'user@example.com');
  52 |       await page.fill('input[name="password"]', 'passwordKeliru123');
  53 |       await page.click('button[type="submit"]');
  54 |     }
  55 | 
  56 |     // 2. Pada percobaan ke-6, sistem seharusnya menampilkan pesan rate limit murni
  57 |     // KONDISI AKTUAL: Karena di Auth.php baris 45 tidak ada perintah 'return;',
  58 |     // eksekusi kode terus berjalan ke bawah (fall-through) sehingga pesan error bertabrakan
  59 |     // dan sistem tetap memproses verifikasi password!
  60 |     const errorAlert = page.locator('.alert-danger');
> 61 |     await expect(errorAlert).toHaveText('Terlalu banyak percobaan login! Coba lagi dalam 15 menit!', { timeout: 3000 });
     |                              ^ Error: expect(locator).toHaveText(expected) failed
  62 |   });
  63 | 
  64 | });
  65 | 
```