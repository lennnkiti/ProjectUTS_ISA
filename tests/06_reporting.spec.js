const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

test.describe('Modul 6: Reporting / Export PDF', () => {

  // Helper animasi mengetik karakter per karakter
  async function typeInput(page, selector, text, delay = 50) {
    const locator = page.locator(selector);
    await locator.click();
    await locator.clear();
    await locator.pressSequentially(text, { delay });
  }

  // Helper login
  async function loginAs(page, email, password, expectedUrlRegex) {
    await page.goto('/auth/login');
    await typeInput(page, 'input[name="email"]', email);
    await typeInput(page, 'input[name="password"]', password);
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL(expectedUrlRegex);
  }

  // Helper ekstrak teks dari stream PDF TCPDF (zlib FlateDecode)
  function extractPdfText(pdfBuffer) {
    let extracted = '';
    const content = pdfBuffer.toString('latin1');
    const streamRegex = /stream[\r\n]+([\s\S]*?)[\r\n]*endstream/g;
    let match;
    while ((match = streamRegex.exec(content)) !== null) {
      const rawStream = Buffer.from(match[1], 'latin1');
      try {
        const inflated = zlib.inflateSync(rawStream).toString('latin1');
        extracted += inflated + '\n';
      } catch (e) {
        extracted += match[1] + '\n';
      }
    }
    return extracted;
  }

  test('TC-RPT-01: Export laporan PDF oleh User biasa (Positif)', async ({ page }) => {
    await loginAs(page, 'ubaya@gmail.com', '12345678', /.*dashboard$/);

    // Pastikan tombol Export PDF tampil di dashboard
    const exportBtn = page.locator('a[href*="/report/exportPdf"]');
    await expect(exportBtn).toBeVisible();

    // Setup listener download lalu klik Export PDF
    const [download] = await Promise.all([
      page.waitForEvent('download'),
      exportBtn.click(),
    ]);

    // Expected Result:
    // 1. Nama file berpola laporan_user_YYYYMMDD_HHMMSS.pdf
    const filename = download.suggestedFilename();
    expect(filename).toMatch(/^laporan_user_\d{8}_\d{6}\.pdf$/);

    // 2. Validasi magic header %PDF dan isi dokumen
    const downloadedPath = await download.path();
    const pdfBuffer = fs.readFileSync(downloadedPath);
    expect(pdfBuffer.subarray(0, 4).toString('ascii')).toBe('%PDF');

    const pdfText = extractPdfText(pdfBuffer);
    expect(pdfText).toContain('Laporan File Saya');
    expect(pdfText).not.toContain('(Pemilik)');
  });

  test('TC-RPT-02: Export laporan PDF oleh Admin (Positif)', async ({ page }) => {
    await loginAs(page, 'admin@securefilesharing.local', 'password', /.*dashboard\/admin/);

    // Pastikan tombol Export Laporan PDF tampil di Admin Panel
    const exportBtn = page.locator('a[href*="/report/exportPdf"]');
    await expect(exportBtn).toBeVisible();

    const [download] = await Promise.all([
      page.waitForEvent('download'),
      exportBtn.click(),
    ]);

    // Expected Result:
    // 1. Nama file berpola laporan_admin_YYYYMMDD_HHMMSS.pdf
    const filename = download.suggestedFilename();
    expect(filename).toMatch(/^laporan_admin_\d{8}_\d{6}\.pdf$/);

    // 2. Validasi header %PDF dan kolom Pemilik khusus Admin
    const downloadedPath = await download.path();
    const pdfBuffer = fs.readFileSync(downloadedPath);
    expect(pdfBuffer.subarray(0, 4).toString('ascii')).toBe('%PDF');

    const pdfText = extractPdfText(pdfBuffer);
    expect(pdfText).toContain('Laporan Semua File');
    expect(pdfText).toContain('Pemilik');
  });

  test('TC-RPT-03: Export PDF ketika user belum memiliki file - Empty State (Positif - Boundary)', async ({ page }) => {
    // 1. Registrasi user baru yang masih 0 file
    const emptyUserEmail = `sqt_empty_rpt_${Date.now()}@ubaya.ac.id`;
    await page.goto('/auth/register');
    await typeInput(page, 'input[name="name"]', 'User Kosong Report');
    await typeInput(page, 'input[name="email"]', emptyUserEmail);
    await typeInput(page, 'input[name="password"]', 'password123');
    await typeInput(page, 'input[name="confirm_password"]', 'password123');
    await page.click('button[type="submit"]');
    await expect(page.locator('.alert-success')).toContainText('Registrasi berhasil, silakan login');

    // 2. Login sebagai user baru tersebut
    await loginAs(page, emptyUserEmail, 'password123', /.*dashboard$/);

    // Verifikasi dashboard menampilkan 0 file
    const totalFileCard = page.locator('.card', { hasText: 'Total' }).first();
    await expect(totalFileCard).toContainText('0');

    // 3. Klik tombol Export PDF
    const [download] = await Promise.all([
      page.waitForEvent('download'),
      page.locator('a[href*="/report/exportPdf"]').click(),
    ]);

    // Expected Result:
    // PDF tetap tergenerate tanpa error PHP dan berisi "Total: 0 file"
    const filename = download.suggestedFilename();
    expect(filename).toMatch(/^laporan_user_\d{8}_\d{6}\.pdf$/);

    const downloadedPath = await download.path();
    const pdfBuffer = fs.readFileSync(downloadedPath);
    expect(pdfBuffer.subarray(0, 4).toString('ascii')).toBe('%PDF');

    const pdfText = extractPdfText(pdfBuffer);
    expect(pdfText).toContain('Total: 0 file');
  });

  test('TC-RPT-04: Akses endpoint Export PDF tanpa login (Negatif)', async ({ page }) => {
    // Pastikan belum login (guest) dan pantau jangan sampai ada event download
    let downloadTriggered = false;
    page.on('download', () => {
      downloadTriggered = true;
    });

    // Akses langsung URL /report/exportPdf
    await page.goto('/report/exportPdf');

    // Expected Result:
    // Tidak ada file PDF yang terdownload dan langsung diarahkan ke /auth/login
    expect(downloadTriggered).toBeFalsy();
    await expect(page).toHaveURL(/.*auth\/login/);
  });

  test('TC-RPT-05: Konsistensi isi laporan PDF setelah penambahan file baru (Positif)', async ({ page }) => {
    await loginAs(page, 'ubaya@gmail.com', '12345678', /.*dashboard$/);

    // 1. Catat jumlah Total File awal di dashboard
    const initialCountText = await page.locator('.card h2.text-primary').first().textContent();
    const initialCount = parseInt(initialCountText.trim(), 10);

    // 2. Upload 1 file baru
    await page.goto('/filehandler/upload');
    const newReportFile = `laporan_baru_${Date.now()}.txt`;
    const tempPath = path.join(__dirname, newReportFile);
    fs.writeFileSync(tempPath, 'Data terbaru untuk uji konsistensi laporan PDF.', 'utf-8');

    await page.setInputFiles('input[name="file"]', tempPath);
    await page.waitForTimeout(400);
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL(/.*dashboard/);

    if (fs.existsSync(tempPath)) {
      fs.unlinkSync(tempPath);
    }

    const expectedNewCount = initialCount + 1;

    // 3. Klik tombol Export PDF di Dashboard
    const [download] = await Promise.all([
      page.waitForEvent('download'),
      page.locator('a[href*="/report/exportPdf"]').click(),
    ]);

    // Expected Result:
    // File PDF terbaru menyertakan nama file baru dan jumlah total file bertambah +1
    const downloadedPath = await download.path();
    const pdfBuffer = fs.readFileSync(downloadedPath);
    expect(pdfBuffer.subarray(0, 4).toString('ascii')).toBe('%PDF');

    const pdfText = extractPdfText(pdfBuffer);
    expect(pdfText).toContain(newReportFile);
    expect(pdfText).toContain(`Total: ${expectedNewCount} file`);
  });

});
