const { test, expect } = require('@playwright/test');
const { useModuleVideo } = require('./module-recorder');
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

test.describe('Modul 6: Reporting / Export PDF', () => {

  const getPage = useModuleVideo(test, 'Modul_6_Reporting_Export_PDF.webm');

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
    const streamRegex = /stream\r?\n([\s\S]*?)endstream/g;
    let match;
    while ((match = streamRegex.exec(content)) !== null) {
      const rawStream = Buffer.from(match[1], 'latin1');
      try {
        // zlib.inflateSync otomatis berhenti di akhir stream zlib walau ada trailing newline
        const inflated = zlib.inflateSync(rawStream).toString('latin1');
        extracted += inflated + '\n';
      } catch (e) {
        extracted += match[1] + '\n';
      }
    }
    return extracted;
  }

  // Helper menampilkan kartu visual hasil verifikasi PDF agar jelas terlihat pada rekaman video
  async function showPdfVerificationBanner(page, info) {
    await page.evaluate((data) => {
      const existing = document.getElementById('sqt-pdf-preview-banner');
      if (existing) existing.remove();

      const card = document.createElement('div');
      card.id = 'sqt-pdf-preview-banner';
      card.style.cssText =
        'position:fixed;bottom:24px;right:24px;z-index:9999;width:430px;' +
        'background:#ffffff;border:2px solid #198754;border-radius:12px;' +
        'box-shadow:0 12px 32px rgba(0,0,0,0.22);padding:16px 18px;font-family:system-ui,sans-serif;';
      card.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <span style="font-weight:700;color:#198754;font-size:15px;">✔ ${data.tcId}: PDF Export Terverifikasi</span>
          <span style="background:#d1e7dd;color:#0f5132;font-size:11px;font-weight:700;padding:2px 8px;border-radius:6px;">${data.header} VALID</span>
        </div>
        <div style="font-size:13px;color:#212529;line-height:1.5;">
          <div><strong>Nama File:</strong> <code>${data.filename}</code></div>
          <div><strong>Ukuran File:</strong> ${data.sizeKB} KB</div>
          <div><strong>Konten Terverifikasi:</strong> ${data.summary}</div>
        </div>
      `;
      document.body.appendChild(card);
    }, info);
    await page.waitForTimeout(1600);
  }

  test('TC-RPT-01: Export laporan PDF oleh User biasa (Positif)', async () => {
    const page = getPage();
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
    const header = pdfBuffer.subarray(0, 4).toString('ascii');
    expect(header).toBe('%PDF');

    const pdfText = extractPdfText(pdfBuffer);
    expect(pdfText).toContain('Laporan File Saya');
    expect(pdfText).not.toContain('(Pemilik)');

    await showPdfVerificationBanner(page, {
      tcId: 'TC-RPT-01',
      filename,
      header,
      sizeKB: (pdfBuffer.length / 1024).toFixed(1),
      summary: 'Laporan File Saya (tanpa kolom Pemilik)',
    });
  });

  test('TC-RPT-02: Export laporan PDF oleh Admin (Positif)', async () => {
    const page = getPage();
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
    const header = pdfBuffer.subarray(0, 4).toString('ascii');
    expect(header).toBe('%PDF');

    const pdfText = extractPdfText(pdfBuffer);
    expect(pdfText).toContain('Laporan Semua File');
    expect(pdfText).toContain('Pemilik');

    await showPdfVerificationBanner(page, {
      tcId: 'TC-RPT-02',
      filename,
      header,
      sizeKB: (pdfBuffer.length / 1024).toFixed(1),
      summary: 'Laporan Semua File (lengkap kolom Pemilik)',
    });
  });

  test('TC-RPT-03: Export PDF ketika user belum memiliki file - Empty State (Positif - Boundary)', async () => {
    const page = getPage();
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
    const header = pdfBuffer.subarray(0, 4).toString('ascii');
    expect(header).toBe('%PDF');

    const pdfText = extractPdfText(pdfBuffer);
    expect(pdfText).toContain('Total: 0 file');

    await showPdfVerificationBanner(page, {
      tcId: 'TC-RPT-03',
      filename,
      header,
      sizeKB: (pdfBuffer.length / 1024).toFixed(1),
      summary: 'Empty State valid — Total: 0 file',
    });
  });

  test('TC-RPT-04: Akses endpoint Export PDF tanpa login (Negatif)', async () => {
    const page = getPage();
    // Tampilkan halaman login terlebih dahulu sambil menunggu cache 1 detik TCPDF kedaluwarsa (menghindari layar putih kosong)
    await page.goto('/auth/login');
    await page.evaluate(() => {
      const note = document.createElement('div');
      note.className = 'alert alert-warning text-center mt-3 container';
      note.style.maxWidth = '500px';
      note.textContent = 'TC-RPT-04: Menguji akses langsung /report/exportPdf tanpa login (Guest)...';
      document.body.prepend(note);
    });
    await page.waitForTimeout(1500);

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
    await page.waitForTimeout(1200);
  });

  test('TC-RPT-05: Konsistensi isi laporan PDF setelah penambahan file baru (Positif)', async () => {
    const page = getPage();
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
    const filename = download.suggestedFilename();
    const downloadedPath = await download.path();
    const pdfBuffer = fs.readFileSync(downloadedPath);
    const header = pdfBuffer.subarray(0, 4).toString('ascii');
    expect(header).toBe('%PDF');

    const pdfText = extractPdfText(pdfBuffer);
    expect(pdfText).toContain(newReportFile);
    expect(pdfText).toContain(`Total: ${expectedNewCount} file`);

    await showPdfVerificationBanner(page, {
      tcId: 'TC-RPT-05',
      filename,
      header,
      sizeKB: (pdfBuffer.length / 1024).toFixed(1),
      summary: `Memuat ${newReportFile} & Total: ${expectedNewCount} file`,
    });
  });

});
