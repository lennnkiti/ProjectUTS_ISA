const { test, expect } = require('@playwright/test');
const { useModuleVideo } = require('./module-recorder');
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

test.describe('Modul 4: Secure File Sharing', () => {

  const getPage = useModuleVideo(test, 'Modul_4_Secure_File_Sharing.webm');

  // Helper fungsi untuk mengeksekusi query database MySQL
  function runSql(sql) {
    try {
      execSync(`"C:\\xampp\\mysql\\bin\\mysql.exe" -u root -e "${sql}"`);
    } catch (e) {
      console.error('SQL Execution Error:', e);
    }
  }

  // Helper animasi mengetik
  async function typeInput(page, selector, text, delay = 50) {
    const locator = page.locator(selector);
    await locator.click();
    await locator.clear();
    await locator.pressSequentially(text, { delay });
  }

  // Helper login user
  async function loginUser(page, email = 'ubaya@gmail.com', password = '12345678') {
    await page.goto('/auth/login');
    await typeInput(page, 'input[name="email"]', email);
    await typeInput(page, 'input[name="password"]', password);
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL(/.*dashboard/);
  }

  // Helper upload file baru untuk keperluan test sharing
  async function uploadTestFile(page, fileName, content) {
    await page.goto('/filehandler/upload');
    const tempPath = path.join(__dirname, fileName);
    fs.writeFileSync(tempPath, content, 'utf-8');

    await page.setInputFiles('input[name="file"]', tempPath);
    await page.waitForTimeout(400);
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL(/.*dashboard/);

    if (fs.existsSync(tempPath)) {
      fs.unlinkSync(tempPath);
    }

    return page.locator('table tbody tr', { hasText: fileName }).first();
  }

  test('TC-SHARE-01: Generate shared link untuk file milik sendiri (Positif)', async () => {
    const page = getPage();
    await loginUser(page);

    // 1. Upload file baru khusus untuk pengujian shared link
    const shareFileName = `dokumen_share_${Date.now()}.txt`;
    const targetRow = await uploadTestFile(page, shareFileName, 'Konten pengujian shared link ISA Ubaya 2026');
    await expect(targetRow).toBeVisible();

    // 2. Daftarkan dialog konfirmasi ("Buat shared link untuk file ini?") dan klik OK
    page.once('dialog', async (dialog) => {
      expect(dialog.message()).toContain('Buat shared link untuk file ini?');
      await dialog.accept();
    });

    // 3. Klik tombol share (tombol biru muda dengan icon bi-share)
    await targetRow.locator('a[href*="/filehandler/share/"]').click();

    // Expected Result:
    // - Redirect ke /dashboard?shared=...
    // - Tampil alert sukses: "Shared link berhasil dibuat!"
    // - Alert menampilkan link dengan pola /filehandler/shared/{token}
    await expect(page).toHaveURL(/.*dashboard\?shared=.*/);
    const successAlert = page.locator('.alert-success');
    await expect(successAlert).toBeVisible();
    await expect(successAlert).toContainText('Shared link berhasil dibuat!');

    const sharedLinkAnchor = successAlert.locator('a[href*="/filehandler/shared/"]');
    await expect(sharedLinkAnchor).toBeVisible();
    const sharedUrl = await sharedLinkAnchor.getAttribute('href');
    expect(sharedUrl).toContain('/filehandler/shared/');
  });

  test('TC-SHARE-02: Download file melalui shared link yang valid dan belum expired (Positif)', async () => {
    const page = getPage();
    await loginUser(page);

    // 1. Siapkan file dengan isi spesifik dan buat shared link-nya
    const fileName = `download_share_${Date.now()}.txt`;
    const originalContent = 'Data Rahasia Berbagi Tautan Aman - ISA SQT Ubaya';
    const targetRow = await uploadTestFile(page, fileName, originalContent);

    page.once('dialog', async (dialog) => {
      await dialog.accept();
    });
    await targetRow.locator('a[href*="/filehandler/share/"]').click();
    await expect(page).toHaveURL(/.*dashboard\?shared=.*/);

    // 2. Ambil URL shared link dari alert
    const sharedLinkAnchor = page.locator('.alert-success a[href*="/filehandler/shared/"]');
    const sharedUrl = await sharedLinkAnchor.getAttribute('href');
    expect(sharedUrl).toBeTruthy();

    // 3. Setup listener download lalu klik link shared file yang baru dibuat
    const downloadPromise = page.waitForEvent('download');
    await sharedLinkAnchor.click();

    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe(fileName);

    // 4. Verifikasi isi file terdekripsi 100% identik dengan file asli
    const downloadedPath = await download.path();
    const downloadedContent = fs.readFileSync(downloadedPath, 'utf-8');
    expect(downloadedContent).toBe(originalContent);
  });

  test('TC-SHARE-03: Akses shared link dengan token tidak valid / acak (Negatif)', async () => {
    const page = getPage();
    await loginUser(page);

    // Akses URL shared link dengan token palsu/acak
    await page.goto('/filehandler/shared/token_palsu_ngawur_99999');

    // Expected Result:
    // Akses ditolak dengan pesan "Link tidak valid!"
    await expect(page.locator('h2')).toContainText('Link tidak valid!');
  });

  test('TC-SHARE-04: Akses shared link yang sudah kedaluwarsa / expired (Negatif - Boundary)', async () => {
    const page = getPage();
    await loginUser(page);

    // 1. Upload file dan buat shared link
    const fileName = `expired_share_${Date.now()}.txt`;
    const targetRow = await uploadTestFile(page, fileName, 'Konten untuk pengujian link kedaluwarsa');

    page.once('dialog', async (dialog) => {
      await dialog.accept();
    });
    await targetRow.locator('a[href*="/filehandler/share/"]').click();

    // 2. Ambil token dari URL shared link
    const sharedLinkAnchor = page.locator('.alert-success a[href*="/filehandler/shared/"]');
    const sharedUrl = await sharedLinkAnchor.getAttribute('href');
    const token = sharedUrl.split('/').pop();

    // 3. Ubah kolom expired_at pada database menjadi 2 jam yang lalu (kedaluwarsa)
    runSql(`USE isa_uts; UPDATE shared_link SET expired_at = DATE_SUB(NOW(), INTERVAL 2 HOUR) WHERE token = '${token}';`);

    // 4. Akses kembali shared link yang sudah expired
    await page.goto(sharedUrl);

    // Expected Result:
    // Ditolak dengan pesan "Link sudah expired!"
    await expect(page.locator('h2')).toContainText('Link sudah expired!');
  });

  test('TC-SHARE-05: Generate shared link untuk file milik user lain (Negatif)', async () => {
    const page = getPage();
    // Login sebagai User B (ubaya@gmail.com - iduser: 3)
    await loginUser(page, 'ubaya@gmail.com', '12345678');

    // Coba generate shared link untuk file id 18 (milik user lain - iduser: 7)
    await page.goto('/filehandler/share/18');

    // Expected Result:
    // Ditolak dengan pesan "File tidak ditemukan!" dan tidak ada shared link yang dibuat
    await expect(page.locator('body')).toContainText('File tidak ditemukan!');
  });

  test('TC-SHARE-06: Akses shared link setelah file aslinya dihapus permanen (Negatif)', async () => {
    const page = getPage();
    await loginUser(page);

    // 1. Upload file baru dan buat shared link
    const fileName = `file_deleted_share_${Date.now()}.txt`;
    const targetRow = await uploadTestFile(page, fileName, 'Konten sebelum file dihapus.');

    page.once('dialog', async (dialog) => {
      await dialog.accept();
    });
    await targetRow.locator('a[href*="/filehandler/share/"]').click();

    const sharedLinkAnchor = page.locator('.alert-success a[href*="/filehandler/shared/"]');
    const sharedUrl = await sharedLinkAnchor.getAttribute('href');

    // 2. Hapus file tersebut secara permanen dari dashboard
    const rowToDelete = page.locator('table tbody tr', { hasText: fileName }).first();
    page.once('dialog', async (dialog) => {
      await dialog.accept();
    });
    await rowToDelete.locator('a[href*="/filehandler/delete/"]').click();
    await expect(page).toHaveURL(/.*dashboard/);

    // 3. Akses kembali URL shared link lama
    await page.goto(sharedUrl);

    // Expected Result:
    // Karena shared_link ikut terhapus saat file didelete, sistem menampilkan "Link tidak valid!"
    await expect(page.locator('h2')).toContainText('Link tidak valid!');
  });

});
