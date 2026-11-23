# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 03_upload_file.spec.js >> Fitur 3: Pengunggahan Berkas & Enkripsi Otomatis >> TC-UPL-03 [SECURITY]: Sistem harus memblokir seluruh ekstensi web executable (.phtml)
- Location: tests\03_upload_file.spec.js:55:3

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('.alert-danger')
Expected substring: "Tipe file tidak diperbolehkan"
Timeout: 3000ms
Error: element(s) not found

Call log:
  - Expect "toContainText" locator('.alert-danger') with timeout 3000ms
  - waiting for locator('.alert-danger')

```

```yaml
- navigation:
  - link " Pria Surabaya's Secure File Sharing":
    - /url: http://127.0.0.1:8000/dashboard
  - list:
    - listitem:
      - link " Dashboard":
        - /url: http://127.0.0.1:8000/dashboard
    - listitem:
      - link " Upload":
        - /url: http://127.0.0.1:8000/filehandler/upload
  - list:
    - listitem:
      - link " User Pengguna\\ user":
        - /url: "#"
- text:  File "exploit_test.phtml" berhasil diupload dan dienkripsi!
- button
- heading " Selamat datang, User Pengguna!" [level=4]
- link " Export PDF":
  - /url: http://127.0.0.1:8000/report/exportPdf
- link " Upload File":
  - /url: http://127.0.0.1:8000/filehandler/upload
- text: 
- heading "Total FIle" [level=5]
- heading "22" [level=2]
- text: 
- heading "Terenkripsi" [level=5]
- heading "22" [level=2]
- text: 
- heading "Storage" [level=5]
- heading [level=2]
- text: 2.1KB
- heading " File Saya" [level=5]
- table:
  - rowgroup:
    - row "# Nama File Hash SHA-256 Tanggal Upload Aksi":
      - columnheader "#"
      - columnheader "Nama File"
      - columnheader "Hash SHA-256"
      - columnheader "Tanggal Upload"
      - columnheader "Aksi"
  - rowgroup:
    - row "1  exploit_test.phtml c39662f85b28aa5182d0bfa2421d565a_1795455578.enc 6d6f6affb1aa24b9f66d... 2026-11-24 00:39:38   ":
      - cell "1"
      - cell " exploit_test.phtml c39662f85b28aa5182d0bfa2421d565a_1795455578.enc"
      - cell "6d6f6affb1aa24b9f66d...":
        - code: 6d6f6affb1aa24b9f66d...
      - cell "2026-11-24 00:39:38"
      - cell "  ":
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/download/44
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/share/44
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/delete/44
    - row "2  sample_doc.txt 2f2cb04628f8a9a297b5a0cb35b8df92_1795455576.enc 48a440b488f3cde76bb1... 2026-11-24 00:39:36   ":
      - cell "2"
      - cell " sample_doc.txt 2f2cb04628f8a9a297b5a0cb35b8df92_1795455576.enc"
      - cell "48a440b488f3cde76bb1...":
        - code: 48a440b488f3cde76bb1...
      - cell "2026-11-24 00:39:36"
      - cell "  ":
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/download/43
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/share/43
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/delete/43
    - row "3  sample_doc.txt 442c2f8cf0bd2c1c818d13470eb0e485_1795455543.enc 63e291e4ceb8aa75ebfe... 2026-11-24 00:39:03   ":
      - cell "3"
      - cell " sample_doc.txt 442c2f8cf0bd2c1c818d13470eb0e485_1795455543.enc"
      - cell "63e291e4ceb8aa75ebfe...":
        - code: 63e291e4ceb8aa75ebfe...
      - cell "2026-11-24 00:39:03"
      - cell "  ":
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/download/42
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/share/42
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/delete/42
    - row "4  sample_doc.txt f84aaf1016de773459f2f1c69285f5aa_1795455542.enc 2239eeaf99d5741d7c84... 2026-11-24 00:39:02   ":
      - cell "4"
      - cell " sample_doc.txt f84aaf1016de773459f2f1c69285f5aa_1795455542.enc"
      - cell "2239eeaf99d5741d7c84...":
        - code: 2239eeaf99d5741d7c84...
      - cell "2026-11-24 00:39:02"
      - cell "  ":
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/download/41
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/share/41
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/delete/41
    - row "5  sample_doc.txt ee208f15b0cbbb4e7316025a46cdba96_1795455506.enc 23db8a77caa054c6387b... 2026-11-24 00:38:26   ":
      - cell "5"
      - cell " sample_doc.txt ee208f15b0cbbb4e7316025a46cdba96_1795455506.enc"
      - cell "23db8a77caa054c6387b...":
        - code: 23db8a77caa054c6387b...
      - cell "2026-11-24 00:38:26"
      - cell "  ":
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/download/38
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/share/38
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/delete/38
    - row "6  sample_doc.txt dfc8aa5cb987fedd144c8415e1119d77_1795455504.enc bb4674c7fc374e434e66... 2026-11-24 00:38:24   ":
      - cell "6"
      - cell " sample_doc.txt dfc8aa5cb987fedd144c8415e1119d77_1795455504.enc"
      - cell "bb4674c7fc374e434e66...":
        - code: bb4674c7fc374e434e66...
      - cell "2026-11-24 00:38:24"
      - cell "  ":
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/download/37
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/share/37
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/delete/37
    - row "7  sample_doc.txt 80b407eaf4d72ae73e71e78e0fb15778_1795455268.enc 7796bdfa7e500541c555... 2026-11-24 00:34:28   ":
      - cell "7"
      - cell " sample_doc.txt 80b407eaf4d72ae73e71e78e0fb15778_1795455268.enc"
      - cell "7796bdfa7e500541c555...":
        - code: 7796bdfa7e500541c555...
      - cell "2026-11-24 00:34:28"
      - cell "  ":
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/download/36
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/share/36
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/delete/36
    - row "8  sample_doc.txt 4df74296e29ef65fbf58bad7a4f515c6_1795455237.enc 8efadeb6927f2a19ed46... 2026-11-24 00:33:57   ":
      - cell "8"
      - cell " sample_doc.txt 4df74296e29ef65fbf58bad7a4f515c6_1795455237.enc"
      - cell "8efadeb6927f2a19ed46...":
        - code: 8efadeb6927f2a19ed46...
      - cell "2026-11-24 00:33:57"
      - cell "  ":
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/download/35
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/share/35
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/delete/35
    - row "9  sample_doc.txt 195712e41f0bfd6c14b5631df74c3144_1795455189.enc af52473b7bba502cbe9a... 2026-11-24 00:33:09   ":
      - cell "9"
      - cell " sample_doc.txt 195712e41f0bfd6c14b5631df74c3144_1795455189.enc"
      - cell "af52473b7bba502cbe9a...":
        - code: af52473b7bba502cbe9a...
      - cell "2026-11-24 00:33:09"
      - cell "  ":
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/download/34
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/share/34
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/delete/34
    - row "10  sample_doc.txt 1d8f593d7d411773a8d89abee3ca71f4_1795455182.enc ad26dceaaf903463f6c2... 2026-11-24 00:33:02   ":
      - cell "10"
      - cell " sample_doc.txt 1d8f593d7d411773a8d89abee3ca71f4_1795455182.enc"
      - cell "ad26dceaaf903463f6c2...":
        - code: ad26dceaaf903463f6c2...
      - cell "2026-11-24 00:33:02"
      - cell "  ":
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/download/33
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/share/33
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/delete/33
    - row "11  sample_doc.txt 27d28c0919db01e2b437b43bdebb90fd_1795455129.enc 5bf752972e16c9766e5c... 2026-11-24 00:32:09   ":
      - cell "11"
      - cell " sample_doc.txt 27d28c0919db01e2b437b43bdebb90fd_1795455129.enc"
      - cell "5bf752972e16c9766e5c...":
        - code: 5bf752972e16c9766e5c...
      - cell "2026-11-24 00:32:09"
      - cell "  ":
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/download/32
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/share/32
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/delete/32
    - row "12  sample_doc.txt 6bf16f300aa73da155aaf774f905b79a_1795455127.enc e8b7e532e20b9c56ae59... 2026-11-24 00:32:07   ":
      - cell "12"
      - cell " sample_doc.txt 6bf16f300aa73da155aaf774f905b79a_1795455127.enc"
      - cell "e8b7e532e20b9c56ae59...":
        - code: e8b7e532e20b9c56ae59...
      - cell "2026-11-24 00:32:07"
      - cell "  ":
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/download/31
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/share/31
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/delete/31
    - row "13  sample_doc.txt 07552502357d823251efcfbb66447784_1795455093.enc 82afaf6f1228d6c8c594... 2026-11-24 00:31:33   ":
      - cell "13"
      - cell " sample_doc.txt 07552502357d823251efcfbb66447784_1795455093.enc"
      - cell "82afaf6f1228d6c8c594...":
        - code: 82afaf6f1228d6c8c594...
      - cell "2026-11-24 00:31:33"
      - cell "  ":
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/download/28
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/share/28
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/delete/28
    - row "14  sample_doc.txt ec3fa5b51765e7caa8997e5c9ae566f6_1795455086.enc 64953d19f46c40d75f92... 2026-11-24 00:31:26   ":
      - cell "14"
      - cell " sample_doc.txt ec3fa5b51765e7caa8997e5c9ae566f6_1795455086.enc"
      - cell "64953d19f46c40d75f92...":
        - code: 64953d19f46c40d75f92...
      - cell "2026-11-24 00:31:26"
      - cell "  ":
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/download/27
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/share/27
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/delete/27
    - row "15  sample_doc.txt b209a31f2ee2898ab3bfea91e1d20fcc_1795455085.enc 189d90395d79d58a3d66... 2026-11-24 00:31:25   ":
      - cell "15"
      - cell " sample_doc.txt b209a31f2ee2898ab3bfea91e1d20fcc_1795455085.enc"
      - cell "189d90395d79d58a3d66...":
        - code: 189d90395d79d58a3d66...
      - cell "2026-11-24 00:31:25"
      - cell "  ":
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/download/26
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/share/26
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/delete/26
    - row "16  sample_doc.txt 7e590fce58e40c7e729b8fb08fc92945_1795455083.enc 25f810a9cb00032500b4... 2026-11-24 00:31:23   ":
      - cell "16"
      - cell " sample_doc.txt 7e590fce58e40c7e729b8fb08fc92945_1795455083.enc"
      - cell "25f810a9cb00032500b4...":
        - code: 25f810a9cb00032500b4...
      - cell "2026-11-24 00:31:23"
      - cell "  ":
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/download/25
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/share/25
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/delete/25
    - row "17  exploit_test.phtml 67c620883f49a1b13938c2800953a6a7_1795455078.enc 632fad525b535a6884a1... 2026-11-24 00:31:18   ":
      - cell "17"
      - cell " exploit_test.phtml 67c620883f49a1b13938c2800953a6a7_1795455078.enc"
      - cell "632fad525b535a6884a1...":
        - code: 632fad525b535a6884a1...
      - cell "2026-11-24 00:31:18"
      - cell "  ":
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/download/24
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/share/24
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/delete/24
    - row "18  sample_doc.txt 6353454ed46341fc62a978d0181dec65_1795455076.enc 01cd63634da0c6c66c17... 2026-11-24 00:31:16   ":
      - cell "18"
      - cell " sample_doc.txt 6353454ed46341fc62a978d0181dec65_1795455076.enc"
      - cell "01cd63634da0c6c66c17...":
        - code: 01cd63634da0c6c66c17...
      - cell "2026-11-24 00:31:16"
      - cell "  ":
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/download/23
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/share/23
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/delete/23
    - row "19  sample_doc.txt 8a003b7bb87a6b4e332340308588027e_1795454982.enc 0bc598b7d740c9c5ae16... 2026-11-24 00:29:42   ":
      - cell "19"
      - cell " sample_doc.txt 8a003b7bb87a6b4e332340308588027e_1795454982.enc"
      - cell "0bc598b7d740c9c5ae16...":
        - code: 0bc598b7d740c9c5ae16...
      - cell "2026-11-24 00:29:42"
      - cell "  ":
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/download/22
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/share/22
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/delete/22
    - row "20  sample_doc.txt 01d25b25e54d6a5bb4024f63d11beb05_1795454951.enc 1d2869628c138043cbb5... 2026-11-24 00:29:11   ":
      - cell "20"
      - cell " sample_doc.txt 01d25b25e54d6a5bb4024f63d11beb05_1795454951.enc"
      - cell "1d2869628c138043cbb5...":
        - code: 1d2869628c138043cbb5...
      - cell "2026-11-24 00:29:11"
      - cell "  ":
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/download/21
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/share/21
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/delete/21
    - row "21  exploit_test.phtml a2e040f753162af17372692c2e2ccb58_1795454930.enc c75573da0f76defb99c3... 2026-11-24 00:28:50   ":
      - cell "21"
      - cell " exploit_test.phtml a2e040f753162af17372692c2e2ccb58_1795454930.enc"
      - cell "c75573da0f76defb99c3...":
        - code: c75573da0f76defb99c3...
      - cell "2026-11-24 00:28:50"
      - cell "  ":
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/download/20
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/share/20
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/delete/20
    - row "22  sample_doc.txt 323c0d0e351cd9cc04f5b1a798837e38_1795454927.enc 8de86c3f45ba2011edb9... 2026-11-24 00:28:47   ":
      - cell "22"
      - cell " sample_doc.txt 323c0d0e351cd9cc04f5b1a798837e38_1795454927.enc"
      - cell "8de86c3f45ba2011edb9...":
        - code: 8de86c3f45ba2011edb9...
      - cell "2026-11-24 00:28:47"
      - cell "  ":
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/download/19
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/share/19
        - link "":
          - /url: http://127.0.0.1:8000/filehandler/delete/19
- contentinfo:  Pria Surabaya's Secure File Sharing © 2026 -- SECURE FILE SHARING SYSTEM | INFORMATION SECURITY AND ASSURANCE UNIVERSITAS SURABAYA
```

# Test source

```ts
  1  | // =============================================================================
  2  | // MODUL UJI 3: Pengunggahan Berkas & Enkripsi Otomatis (File Upload & Security)
  3  | // File       : tests/03_upload_file.spec.js
  4  | // Deskripsi  : Menguji upload berkas dokumen sah, pemblokiran ekstensi terlarang,
  5  | //              dan mengekspos celah keamanan Incomplete Blacklist bypass.
  6  | // =============================================================================
  7  | 
  8  | const { test, expect } = require('@playwright/test');
  9  | const path = require('path');
  10 | const { resetLoginAttempts, seedDefaultUsers } = require('./helpers/db');
  11 | 
  12 | test.describe('Fitur 3: Pengunggahan Berkas & Enkripsi Otomatis', () => {
  13 | 
  14 |   test.beforeEach(async ({ page }) => {
  15 |     resetLoginAttempts();
  16 |     seedDefaultUsers();
  17 |     // Login sebagai user biasa terlebih dahulu
  18 |     await page.goto('/auth/login');
  19 |     await page.fill('input[name="email"]', 'user@example.com');
  20 |     await page.fill('input[name="password"]', 'password123');
  21 |     await page.click('button[type="submit"]');
  22 |     await page.waitForURL(/.*dashboard/);
  23 | 
  24 |     // Buka halaman form upload file
  25 |     await page.goto('/filehandler/upload');
  26 |   });
  27 | 
  28 |   // TC-UPL-01: Upload Berkas Dokumen Teks Sah (.txt) (PASSED)
  29 |   test('TC-UPL-01: Berhasil mengunggah berkas teks sah dan terenkripsi', async ({ page }) => {
  30 |     const filePath = path.join(__dirname, 'fixtures', 'sample_doc.txt');
  31 | 
  32 |     // 1. Pilih berkas valid
  33 |     await page.setInputFiles('input[type="file"]', filePath);
  34 | 
  35 |     // 2. Klik tombol Upload
  36 |     await page.click('button[type="submit"]');
  37 | 
  38 |     // 3. Verifikasi: Berhasil kembali ke dashboard dengan notifikasi sukses
  39 |     await expect(page).toHaveURL(/.*dashboard/);
  40 |     await expect(page.locator('.alert-success')).toContainText('berhasil diupload dan dienkripsi');
  41 |   });
  42 | 
  43 |   // TC-UPL-02: Pemblokiran Ekstensi Binary Terlarang (.exe) (PASSED)
  44 |   test('TC-UPL-02: Sistem menolak pengunggahan berkas binary eksekutabel (.exe)', async ({ page }) => {
  45 |     const exePath = path.join(__dirname, 'fixtures', 'malicious_file.exe');
  46 | 
  47 |     await page.setInputFiles('input[type="file"]', exePath);
  48 |     await page.click('button[type="submit"]');
  49 | 
  50 |     // Verifikasi: Upload ditolak dengan pesan error
  51 |     await expect(page.locator('.alert-danger')).toContainText('Tipe file tidak diperbolehkan');
  52 |   });
  53 | 
  54 |   // TC-UPL-03: Pengujian Keamanan - Validasi Ekstensi Berbahaya Alternatif (EXPECTED FAIL / VULNERABLE)
  55 |   test('TC-UPL-03 [SECURITY]: Sistem harus memblokir seluruh ekstensi web executable (.phtml)', async ({ page }) => {
  56 |     // Skenario Keamanan:
  57 |     // Standar OWASP mensyaratkan validasi berkas menggunakan Whitelist ekstensi dan MIME type biner.
  58 |     // Aplikasi ini hanya memakai Blacklist terbatas: ['php', 'exe', 'sh', 'bat', 'cmd', 'js'].
  59 |     // Penyerang dapat mengunggah berkas '.phtml' yang dapat dieksekusi oleh server web.
  60 | 
  61 |     const exploitPath = path.join(__dirname, 'fixtures', 'exploit_test.phtml');
  62 |     await page.setInputFiles('input[type="file"]', exploitPath);
  63 |     await page.click('button[type="submit"]');
  64 | 
  65 |     // Ekspektasi Keamanan: Sistem seharusnya MENOLAK berkas .phtml berbahaya
  66 |     // KONDISI AKTUAL: Sistem meloloskan file .phtml dan mengalihkan ke dashboard (Celah Keamanan!)
> 67 |     await expect(page.locator('.alert-danger')).toContainText('Tipe file tidak diperbolehkan', { timeout: 3000 });
     |                                                 ^ Error: expect(locator).toContainText(expected) failed
  68 |   });
  69 | 
  70 | });
  71 | 
```