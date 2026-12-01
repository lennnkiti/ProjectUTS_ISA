const { test, expect } = require('@playwright/test');
const { useModuleVideo } = require('./module-recorder');
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

test.describe('Modul 3: File Management', () => {

  const getPage = useModuleVideo(test, 'Modul_3_File_Management.webm');

  // Helper animasi mengetik karakter per karakter (keystroke visual)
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

  const uploadsDir = path.join(__dirname, '../public/uploads');

  test('TC-FILE-01: Upload file valid dan terenkripsi otomatis (Positif)', async () => {
    const page = getPage();
    await loginUser(page);

    // 1. Buka halaman upload file
    await page.goto('/filehandler/upload');
    await expect(page).toHaveURL(/.*filehandler\/upload/);
    await expect(page.locator('.card h5')).toContainText('Upload File Terenkripsi');

    // 2. Siapkan file valid contoh untuk diupload
    const fileName = `dokumen_valid_${Date.now()}.txt`;
    const fileContent = 'Dokumen Rahasia ISA SQT Ubaya 2026 - Enkripsi AES-256 Validasi';
    const tempFilePath = path.join(__dirname, fileName);
    fs.writeFileSync(tempFilePath, fileContent, 'utf-8');

    // 3. Masukkan file ke input
    await page.setInputFiles('input[name="file"]', tempFilePath);
    await page.waitForTimeout(500); // jeda visual

    // 4. Klik tombol "Upload dan enkripsi sekarang"
    await page.click('button[type="submit"]');

    // Expected Result:
    // - Redirect ke /dashboard
    // - Muncul alert sukses "File ... berhasil diupload dan dienkripsi!"
    // - File muncul di tabel dengan ekstensi .enc dan kode hash SHA-256
    await expect(page).toHaveURL(/.*dashboard/);
    const successAlert = page.locator('.alert-success');
    await expect(successAlert).toBeVisible();
    await expect(successAlert).toContainText(`File "${fileName}" berhasil diupload dan dienkripsi!`);

    // Verifikasi baris file di tabel dashboard
    const fileRow = page.locator('table tbody tr', { hasText: fileName }).first();
    await expect(fileRow).toBeVisible();
    await expect(fileRow).toContainText('.enc');

    // Bersihkan file temporary lokal
    if (fs.existsSync(tempFilePath)) {
      fs.unlinkSync(tempFilePath);
    }
  });

  test('TC-FILE-02: Upload file dengan ekstensi terlarang .php (Negatif)', async () => {
    const page = getPage();
    await loginUser(page);
    await page.goto('/filehandler/upload');

    // Siapkan file dengan ekstensi terlarang (.php)
    const dangerousFileName = 'exploit_shell.php';
    const tempDangerPath = path.join(__dirname, dangerousFileName);
    fs.writeFileSync(tempDangerPath, '<?php echo "Exploit payload test"; ?>', 'utf-8');

    await page.setInputFiles('input[name="file"]', tempDangerPath);
    await page.waitForTimeout(500);
    await page.click('button[type="submit"]');

    // Expected Result:
    // Upload ditolak, tetap di /filehandler/upload, muncul error "Tipe file tidak diperbolehkan!"
    const errorAlert = page.locator('.alert-danger');
    await expect(errorAlert).toBeVisible();
    await expect(errorAlert).toContainText('Tipe file tidak diperbolehkan!');

    if (fs.existsSync(tempDangerPath)) {
      fs.unlinkSync(tempDangerPath);
    }
  });

  test('TC-FILE-03: Submit form upload tanpa memilih file (Negatif)', async () => {
    const page = getPage();
    await loginUser(page);
    await page.goto('/filehandler/upload');

    // Bypass validasi HTML5 required agar form dapat disubmit tanpa file
    await page.evaluate(() => {
      document.querySelector('input[name="file"]')?.removeAttribute('required');
    });

    await page.waitForTimeout(400);
    await page.click('button[type="submit"]');

    // Expected Result:
    // Ditolak dengan pesan "Tidak ada file yang dipilih! (Error Code: 4)"
    const errorAlert = page.locator('.alert-danger');
    await expect(errorAlert).toBeVisible();
    await expect(errorAlert).toContainText('Tidak ada file yang dipilih! (Error Code: 4)');
  });

  test('TC-FILE-04: Upload file melebihi batas ukuran limit (Negatif - Boundary)', async () => {
    const page = getPage();
    await loginUser(page);
    await page.goto('/filehandler/upload');

    // Siapkan buffer 3MB (melebihi batas default upload_max_filesize PHP 2MB)
    const largeBuffer = Buffer.alloc(3 * 1024 * 1024, 'X');
    await page.setInputFiles('input[name="file"]', {
      name: 'large_payload_exceeding_limit.pdf',
      mimeType: 'application/pdf',
      buffer: largeBuffer,
    });

    await page.waitForTimeout(500);
    await page.click('button[type="submit"]');

    // Expected Result:
    // Upload ditolak dan tampil alert batas ukuran file
    const errorAlert = page.locator('.alert-danger');
    await expect(errorAlert).toBeVisible();
    await expect(errorAlert).toContainText(/Ukuran file melebihi limit|Terjadi error saat upload/i);
  });

  test('TC-FILE-05: Download file milik sendiri yang masih utuh (Positif)', async () => {
    const page = getPage();
    await loginUser(page);

    // 1. Upload file khusus untuk didownload agar terjamin utuh dan independen
    await page.goto('/filehandler/upload');
    const downloadFileName = `dokumen_download_${Date.now()}.txt`;
    const originalContent = 'Data Asli Terenkripsi AES-256 SQT Ubaya 2026';
    const tempFilePath = path.join(__dirname, downloadFileName);
    fs.writeFileSync(tempFilePath, originalContent, 'utf-8');

    await page.setInputFiles('input[name="file"]', tempFilePath);
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL(/.*dashboard/);

    // 2. Temukan baris file tersebut di tabel dashboard
    const targetRow = page.locator('table tbody tr', { hasText: downloadFileName }).first();
    await expect(targetRow).toBeVisible();

    // 3. Setup listener event download
    const downloadPromise = page.waitForEvent('download');

    // 4. Klik tombol download (tombol hijau dengan icon bi-download)
    await targetRow.locator('a[href*="/filehandler/download/"]').click();

    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe(downloadFileName);

    // 5. Verifikasi file hasil unduhan terdekripsi 100% identik dengan file asli
    const downloadedPath = await download.path();
    expect(downloadedPath).toBeTruthy();
    const downloadedContent = fs.readFileSync(downloadedPath, 'utf-8');
    expect(downloadedContent).toBe(originalContent);

    // Bersihkan file temporary lokal
    if (fs.existsSync(tempFilePath)) {
      fs.unlinkSync(tempFilePath);
    }
  });

  test('TC-FILE-06: Download file yang telah dimodifikasi di server - Integrity Check (Negatif)', async () => {
    const page = getPage();
    await loginUser(page);

    // 1. Upload file baru khusus untuk uji integritas
    await page.goto('/filehandler/upload');
    const integrityFile = `integrity_check_${Date.now()}.txt`;
    const tempIntegrityPath = path.join(__dirname, integrityFile);
    fs.writeFileSync(tempIntegrityPath, 'Content valid sebelum dimanipulasi.', 'utf-8');

    await page.setInputFiles('input[name="file"]', tempIntegrityPath);
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL(/.*dashboard/);

    // 2. Ambil nama file .enc dari baris file tersebut di tabel
    const targetRow = page.locator('table tbody tr', { hasText: integrityFile }).first();
    await expect(targetRow).toBeVisible();
    const encNameText = await targetRow.locator('small.text-muted').textContent();
    const encFileName = encNameText.trim();

    // 3. Manipulasi file fisik .enc di server dengan mengubah/menambahkan byte
    const targetEncPath = path.join(uploadsDir, encFileName);
    expect(fs.existsSync(targetEncPath)).toBeTruthy();
    fs.appendFileSync(targetEncPath, 'TAMPERED_BYTE_DATA_ATTACK');

    // 4. Klik link download file yang sudah dimodifikasi
    await targetRow.locator('a[href*="/filehandler/download/"]').click();

    // Expected Result:
    // Download dibatalkan dan sistem menampilkan pesan Integrity Check Gagal
    const alertDanger = page.locator('.alert-danger');
    await expect(alertDanger).toBeVisible();
    await expect(alertDanger).toContainText('Integrity Check Gagal!');
    await expect(alertDanger).toContainText('File telah dimodifikasi atau corrupt');

    // Bersihkan file lokal
    if (fs.existsSync(tempIntegrityPath)) {
      fs.unlinkSync(tempIntegrityPath);
    }
  });

  test('TC-FILE-07: Download file milik user lain - Akses Ilegal/IDOR (Negatif)', async () => {
    const page = getPage();
    // Login sebagai user biasa
    await loginUser(page, 'ubaya@gmail.com', '12345678');

    // Akses download file ID milik user lain (file id 18 milik user 7)
    await page.goto('/filehandler/download/18');

    // Expected Result:
    // Ditolak dengan pesan "File tidak ditemukan atau bukan milik Anda!"
    const alertDanger = page.locator('.alert-danger');
    await expect(alertDanger).toBeVisible();
    await expect(alertDanger).toContainText('File tidak ditemukan atau bukan milik Anda!');
  });

  test('TC-FILE-08: Download file ketika file fisik .enc hilang dari server (Negatif)', async () => {
    const page = getPage();
    await loginUser(page);

    // 1. Upload file baru
    await page.goto('/filehandler/upload');
    const ghostFile = `ghost_file_${Date.now()}.txt`;
    const tempGhostPath = path.join(__dirname, ghostFile);
    fs.writeFileSync(tempGhostPath, 'File ini akan dihapus fisiknya.', 'utf-8');

    await page.setInputFiles('input[name="file"]', tempGhostPath);
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL(/.*dashboard/);

    // 2. Ambil nama file .enc
    const ghostRow = page.locator('table tbody tr', { hasText: ghostFile }).first();
    await expect(ghostRow).toBeVisible();
    const encNameText = await ghostRow.locator('small.text-muted').textContent();
    const encFileName = encNameText.trim();

    // 3. Hapus file fisik .enc dari server secara manual
    const targetEncPath = path.join(uploadsDir, encFileName);
    if (fs.existsSync(targetEncPath)) {
      fs.unlinkSync(targetEncPath);
    }

    // 4. Coba download file tersebut
    await ghostRow.locator('a[href*="/filehandler/download/"]').click();

    // Expected Result:
    // Tampil pesan "File fisik tidak ditemukan!"
    const alertDanger = page.locator('.alert-danger');
    await expect(alertDanger).toBeVisible();
    await expect(alertDanger).toContainText('File fisik tidak ditemukan!');

    if (fs.existsSync(tempGhostPath)) {
      fs.unlinkSync(tempGhostPath);
    }
  });

  test('TC-FILE-09: Hapus file permanen milik sendiri (Positif)', async () => {
    const page = getPage();
    await loginUser(page);

    // 1. Upload file baru yang akan dihapus
    await page.goto('/filehandler/upload');
    const deleteFileName = `file_delete_${Date.now()}.txt`;
    const tempDeletePath = path.join(__dirname, deleteFileName);
    fs.writeFileSync(tempDeletePath, 'Data sementara sebelum penghapusan permanen.', 'utf-8');

    await page.setInputFiles('input[name="file"]', tempDeletePath);
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL(/.*dashboard/);

    // 2. Temukan baris file tersebut
    const targetRow = page.locator('table tbody tr', { hasText: deleteFileName }).first();
    await expect(targetRow).toBeVisible();
    const encNameText = await targetRow.locator('small.text-muted').textContent();
    const encFileName = encNameText.trim();
    const encFilePath = path.join(uploadsDir, encFileName);

    // 3. Daftarkan event dialog konfirmasi penghapusan dan klik OK (accept)
    page.once('dialog', async (dialog) => {
      expect(dialog.message()).toContain('Hapus file ini permanen?');
      await dialog.accept();
    });

    // 4. Klik tombol delete (tombol merah dengan icon bi-trash)
    await targetRow.locator('a[href*="/filehandler/delete/"]').click();

    // Expected Result:
    // Redirect ke /dashboard, file hilang dari tabel, dan file fisik .enc terhapus dari disk
    await expect(page).toHaveURL(/.*dashboard/);
    await expect(page.locator('table tbody tr', { hasText: deleteFileName })).toHaveCount(0);
    expect(fs.existsSync(encFilePath)).toBeFalsy();

    if (fs.existsSync(tempDeletePath)) {
      fs.unlinkSync(tempDeletePath);
    }
  });

  test('TC-FILE-10: Membatalkan penghapusan file pada dialog konfirmasi (Negatif)', async () => {
    const page = getPage();
    await loginUser(page);
    await page.goto('/dashboard');

    // Ambil baris file pertama yang ada
    const firstFileRow = page.locator('table tbody tr').first();
    await expect(firstFileRow).toBeVisible();
    const originalFileText = await firstFileRow.textContent();

    // Daftarkan event dialog konfirmasi penghapusan dan klik CANCEL (dismiss)
    page.once('dialog', async (dialog) => {
      expect(dialog.message()).toContain('Hapus file ini permanen?');
      await dialog.dismiss();
    });

    // Klik tombol delete
    await firstFileRow.locator('a[href*="/filehandler/delete/"]').click();
    await page.waitForTimeout(500);

    // Expected Result:
    // File tidak terhapus dan tetap tampil di tabel dashboard
    await expect(page).toHaveURL(/.*dashboard/);
    await expect(firstFileRow).toBeVisible();
    expect(await firstFileRow.textContent()).toEqual(originalFileText);
  });

});
