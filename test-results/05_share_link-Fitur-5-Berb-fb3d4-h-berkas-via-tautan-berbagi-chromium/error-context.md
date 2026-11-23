# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 05_share_link.spec.js >> Fitur 5: Berbagi Tautan Aman (Public Secure Share Link) >> TC-SHR-02 [CRITICAL BROKEN]: Tamu publik tanpa login harus dapat mengunduh berkas via tautan berbagi
- Location: tests\05_share_link.spec.js:45:3

# Error details

```
Error: expect(page).not.toHaveURL(expected) failed

Expected pattern: not /.*auth\/login/
Received string: "http://127.0.0.1:8000/auth/login"
Timeout: 5000ms

Call log:
  - Expect "not toHaveURL" with timeout 5000ms
    14 × locator resolved to <html lang="id">…</html>
       - unexpected value "http://127.0.0.1:8000/auth/login"

```

```yaml
- text: 
- heading "Pria Surabaya's Secure File Sharing" [level=4]
- paragraph: Masuk ke akun Anda
- text: Email 
- textbox "email@example.com"
- text: Password 
- textbox "Masukkan password"
- button " Login"
- separator
- paragraph:
  - text: Belum punya akun?
  - link "Daftar Sekarang":
    - /url: http://127.0.0.1:8000/auth/register
- contentinfo:  Pria Surabaya's Secure File Sharing © 2026 -- SECURE FILE SHARING SYSTEM | INFORMATION SECURITY AND ASSURANCE UNIVERSITAS SURABAYA
```

# Test source

```ts
  1  | // =============================================================================
  2  | // MODUL UJI 5: Berbagi Tautan Aman & Akses Tamu (Secure Share Link & Guest Download)
  3  | // File       : tests/05_share_link.spec.js
  4  | // Deskripsi  : Menguji pembuatan tautan publik, serta mengekspos bug kritis
  5  | //              di mana tautan publik diblokir total oleh filter login global.
  6  | // =============================================================================
  7  | 
  8  | const { test, expect } = require('@playwright/test');
  9  | const path = require('path');
  10 | const { resetLoginAttempts, seedDefaultUsers } = require('./helpers/db');
  11 | 
  12 | test.describe('Fitur 5: Berbagi Tautan Aman (Public Secure Share Link)', () => {
  13 | 
  14 |   test.beforeEach(async ({ page }) => {
  15 |     resetLoginAttempts();
  16 |     seedDefaultUsers();
  17 |     // Login sebagai user
  18 |     await page.goto('/auth/login');
  19 |     await page.fill('input[name="email"]', 'user@example.com');
  20 |     await page.fill('input[name="password"]', 'password123');
  21 |     await page.click('button[type="submit"]');
  22 |     await page.waitForURL(/.*dashboard/);
  23 | 
  24 |     // Upload berkas jika belum ada
  25 |     await page.goto('/filehandler/upload');
  26 |     const filePath = path.join(__dirname, 'fixtures', 'sample_doc.txt');
  27 |     await page.setInputFiles('input[type="file"]', filePath);
  28 |     await page.click('button[type="submit"]');
  29 |     await page.waitForURL(/.*dashboard/);
  30 |   });
  31 | 
  32 |   // TC-SHR-01: Pembangkitan Tautan Berbagi Aman oleh Pemilik Berkas (PASSED)
  33 |   test('TC-SHR-01: Pemilik berkas berhasil menghasilkan tautan berbagi publik', async ({ page }) => {
  34 |     // 1. Ambil URL aksi share dan kunjungi langsung
  35 |     const shareLink = await page.locator('a[href*="/filehandler/share/"]').first().getAttribute('href');
  36 |     await page.goto(shareLink);
  37 | 
  38 |     // 2. Verifikasi: Notifikasi sukses muncul dan URL tautan berbagi ditampilkan
  39 |     await expect(page.locator('.alert-success:has-text("Shared link")')).toBeVisible();
  40 |     const shareLinkEl = page.locator('.alert-success a[target="_blank"]');
  41 |     await expect(shareLinkEl).toBeVisible();
  42 |   });
  43 | 
  44 |   // TC-SHR-02: Pengujian Fungsional Inti - Akses Unduh oleh Pengguna Tamu (EXPECTED FAIL / BROKEN)
  45 |   test('TC-SHR-02 [CRITICAL BROKEN]: Tamu publik tanpa login harus dapat mengunduh berkas via tautan berbagi', async ({ browser, page }) => {
  46 |     // Skenario Bisnis Utama:
  47 |     // Fitur 'Secure Shared Link' dibuat agar pengguna dapat membagikan berkas ke klien/pihak luar
  48 |     // TANPA mewajibkan penerima memiliki akun login di sistem.
  49 | 
  50 |     // 1. Buat tautan berbagi terlebih dahulu
  51 |     const shareLink = await page.locator('a[href*="/filehandler/share/"]').first().getAttribute('href');
  52 |     await page.goto(shareLink);
  53 |     await expect(page.locator('.alert-success:has-text("Shared link")')).toBeVisible();
  54 |     const shareLinkEl = page.locator('.alert-success a[target="_blank"]');
  55 |     const shareUrl = await shareLinkEl.getAttribute('href');
  56 | 
  57 |     // 2. Buka sesi browser BARU (sebagai TAMU tanpa cookie login)
  58 |     const guestContext = await browser.newContext();
  59 |     const guestPage = await guestContext.newPage();
  60 | 
  61 |     // 3. Tamu membuka tautan berbagi
  62 |     await guestPage.goto(shareUrl);
  63 | 
  64 |     // 4. Ekspektasi Fungsional: Tamu TIDAK BOLEH dipaksa masuk ke form login
  65 |     // KONDISI AKTUAL (FATAL DEFECT): FileHandler::__construct baris 11 memanggil
  66 |     // requireLogin() secara global, sehingga tamu langsung ditendang ke /auth/login (Fitur Rusak Total!)
> 67 |     await expect(guestPage).not.toHaveURL(/.*auth\/login/);
     |                                 ^ Error: expect(page).not.toHaveURL(expected) failed
  68 | 
  69 |     await guestContext.close();
  70 |   });
  71 | 
  72 | });
  73 | 
```