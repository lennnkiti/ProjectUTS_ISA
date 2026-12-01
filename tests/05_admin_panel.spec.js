const { test, expect } = require('@playwright/test');
const { useModuleVideo } = require('./module-recorder');
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

test.describe('Modul 5: Admin Panel', () => {

  const getPage = useModuleVideo(test, 'Modul_5_Admin_Panel.webm');

  // Helper bersihkan login_attempts agar tidak terkena rate limit saat tes berulang
  function resetLoginAttempts() {
    try {
      execSync('"C:\\xampp\\mysql\\bin\\mysql.exe" -u root -e "USE isa_uts; DELETE FROM login_attempts WHERE ip_address IN (\'127.0.0.1\', \'::1\');"');
    } catch (e) {}
  }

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

  test.beforeEach(async () => {
    resetLoginAttempts();
  });

  test.afterAll(async () => {
    resetLoginAttempts();
  });

  test('TC-ADM-01: Tampilan statistik dan tabel utama pada Admin Panel (Positif)', async () => {
    const page = getPage();
    await loginAs(page, 'admin@securefilesharing.local', 'password', /.*dashboard\/admin/);

    // Verifikasi Heading Admin Panel
    await expect(page.locator('h4')).toContainText('Admin Panel');

    // Verifikasi Kartu Statistik (Total User & Total Files)
    const totalUserCard = page.locator('.card', { hasText: 'Total User' });
    const totalFilesCard = page.locator('.card', { hasText: 'Total Files' });
    await expect(totalUserCard).toBeVisible();
    await expect(totalFilesCard).toBeVisible();

    const userCount = parseInt(await totalUserCard.locator('h2').textContent(), 10);
    const filesCount = parseInt(await totalFilesCard.locator('h2').textContent(), 10);
    expect(userCount).toBeGreaterThan(0);
    expect(filesCount).toBeGreaterThanOrEqual(0);

    // Verifikasi 3 tabel utama tampil: Daftar User, Semua File, dan Security Logs
    await expect(page.locator('.card h5', { hasText: 'Daftar User' })).toBeVisible();
    await expect(page.locator('.card h5', { hasText: 'Semua File' })).toBeVisible();
    await expect(page.locator('.card h5', { hasText: 'Security Logs' })).toBeVisible();
  });

  test('TC-ADM-02: User biasa mencoba mengakses halaman Admin Panel (Negatif)', async () => {
    const page = getPage();
    // 1. Login sebagai user biasa
    await loginAs(page, 'ubaya@gmail.com', '12345678', /.*dashboard$/);

    // 2. Akses langsung URL Admin Panel
    await page.goto('/dashboard/admin');

    // Expected Result:
    // Akses ditolak dan langsung di-redirect ke /dashboard
    await expect(page).toHaveURL(/.*dashboard$/);
    await expect(page.locator('h4')).not.toContainText('Admin Panel');
  });

  test('TC-ADM-03: Verifikasi fitur Data Masking pada Admin Panel (Positif)', async () => {
    const page = getPage();
    await loginAs(page, 'admin@securefilesharing.local', 'password', /.*dashboard\/admin/);

    // 1. Periksa masking Email pada tabel Daftar User (mengandung '***' dan icon sensor)
    const userTable = page.locator('.card', { hasText: 'Daftar User' }).locator('table');
    const firstUserRow = userTable.locator('tbody tr').first();
    await expect(firstUserRow).toBeVisible();
    await expect(firstUserRow).toContainText(/\*\*\*.*@/);
    await expect(firstUserRow.locator('i.bi-eye-slash')).toBeVisible();

    // 2. Periksa masking Nama Enkripsi dan Hash SHA-256 pada tabel Semua File
    const filesTable = page.locator('.card', { hasText: 'Semua File' }).locator('table');
    const firstFileRow = filesTable.locator('tbody tr').first();
    await expect(firstFileRow).toBeVisible();
    // Email pemilik tersensor
    await expect(firstFileRow).toContainText(/\*\*\*.*@/);
    // Nama terenkripsi tersensor ('********.enc')
    await expect(firstFileRow.locator('small.text-muted').first()).toContainText('********');
    await expect(firstFileRow.locator('small.text-muted').first()).toContainText('.enc');
    // Hash SHA-256 tersensor ('****') dengan icon shield-lock
    await expect(firstFileRow.locator('code')).toContainText('****');
    await expect(firstFileRow.locator('i.bi-shield-lock')).toBeVisible();
  });

  test('TC-ADM-04: Admin mencoba mendownload file milik user lain (Negatif)', async () => {
    const page = getPage();
    await loginAs(page, 'admin@securefilesharing.local', 'password', /.*dashboard\/admin/);

    // Cari file di tabel Semua File milik user biasa (bukan Administrator)
    const filesTable = page.locator('.card', { hasText: 'Semua File' }).locator('table');
    const userFileRow = filesTable.locator('tbody tr', { hasText: 'Christopher Albert' }).first();
    await expect(userFileRow).toBeVisible();

    // Klik tombol Download pada file milik user tersebut
    await userFileRow.locator('a[href*="/filehandler/download/"]').click();

    // Expected Result:
    // Download ditolak dengan pesan "Anda tidak boleh membaca file user!"
    const errorAlert = page.locator('.alert-danger');
    await expect(errorAlert).toBeVisible();
    await expect(errorAlert).toContainText('Anda tidak boleh membaca file user!');
  });

  test('TC-ADM-05: Admin menghapus file milik user dari Admin Panel (Positif)', async () => {
    const page = getPage();
    // 1. Login sebagai user biasa terlebih dahulu untuk upload file dummy target penghapusan admin
    await loginAs(page, 'ubaya@gmail.com', '12345678', /.*dashboard$/);
    await page.goto('/filehandler/upload');

    const targetFileName = `target_admin_delete_${Date.now()}.txt`;
    const tempPath = path.join(__dirname, targetFileName);
    fs.writeFileSync(tempPath, 'File sementara untuk tes hapus dari Admin Panel', 'utf-8');
    await page.setInputFiles('input[name="file"]', tempPath);
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL(/.*dashboard/);
    if (fs.existsSync(tempPath)) fs.unlinkSync(tempPath);

    // Logout dari user biasa
    await page.click('.navbar .nav-item.dropdown a.dropdown-toggle');
    await page.click('.navbar .dropdown-item:has-text("Logout")');
    await expect(page).toHaveURL(/.*auth\/login/);

    // 2. Login sebagai Admin dan buka Admin Panel
    await loginAs(page, 'admin@securefilesharing.local', 'password', /.*dashboard\/admin/);

    const totalFilesCard = page.locator('.card', { hasText: 'Total Files' });
    const initialFilesCount = parseInt(await totalFilesCard.locator('h2').textContent(), 10);

    // 3. Temukan file target pada tabel Semua File
    const filesTable = page.locator('.card', { hasText: 'Semua File' }).locator('table');
    const targetRow = filesTable.locator('tbody tr', { hasText: targetFileName }).first();
    await expect(targetRow).toBeVisible();

    // 4. Daftarkan dialog konfirmasi penghapusan ('Hapus file ini?') dan klik OK
    page.once('dialog', async (dialog) => {
      expect(dialog.message()).toContain('Hapus file ini?');
      await dialog.accept();
    });

    await targetRow.locator('a[href*="/filehandler/delete/"]').click();
    await expect(page).toHaveURL(/.*dashboard/);

    // 5. Kembali ke Admin Panel untuk verifikasi file hilang & Total Files berkurang 1
    await page.goto('/dashboard/admin');
    await expect(filesTable.locator('tbody tr', { hasText: targetFileName })).toHaveCount(0);
    const updatedFilesCount = parseInt(await totalFilesCard.locator('h2').textContent(), 10);
    expect(updatedFilesCount).toBe(initialFilesCount - 1);
  });

  test('TC-ADM-06: Pencatatan dan tampilan Security Logs di Admin Panel (Positif)', async () => {
    const page = getPage();
    // 1. Picu sebuah event keamanan (LOGIN_FAILED) dengan gagal login 1 kali
    await page.goto('/auth/login');
    const triggerEmail = `log_trigger_${Date.now()}@ubaya.ac.id`;
    await typeInput(page, 'input[name="email"]', triggerEmail);
    await typeInput(page, 'input[name="password"]', 'wrongpass123');
    await page.click('button[type="submit"]');
    await expect(page.locator('.alert-danger')).toBeVisible();

    resetLoginAttempts();

    // 2. Login sebagai Admin lalu gulir ke tabel Security Logs
    await loginAs(page, 'admin@securefilesharing.local', 'password', /.*dashboard\/admin/);

    const logsCard = page.locator('.card', { hasText: 'Security Logs' });
    await logsCard.scrollIntoViewIfNeeded();
    await expect(logsCard).toBeVisible();

    // 3. Verifikasi log terbaru menampilkan LOGIN_FAILED dan email pemicu
    const latestLogRow = logsCard.locator('table tbody tr').first();
    await expect(latestLogRow).toBeVisible();
    await expect(latestLogRow).toContainText('LOGIN_FAILED');
    await expect(latestLogRow).toContainText(triggerEmail);
    // Pastikan kolom IP Address terisi
    await expect(latestLogRow.locator('code')).not.toBeEmpty();
  });

  test('TC-ADM-07: Pembedaan visual badge role Admin dan User pada Daftar User (Positif - UI)', async () => {
    const page = getPage();
    await loginAs(page, 'admin@securefilesharing.local', 'password', /.*dashboard\/admin/);

    const userTable = page.locator('.card', { hasText: 'Daftar User' }).locator('table');
    const adminBadge = userTable.locator('tbody tr span.badge', { hasText: 'Admin' }).first();
    const userBadge = userTable.locator('tbody tr span.badge', { hasText: 'User' }).first();

    await expect(adminBadge).toBeVisible();
    await expect(userBadge).toBeVisible();

    const adminBadgeClass = await adminBadge.getAttribute('class');
    const userBadgeClass = await userBadge.getAttribute('class');

    // Expected Result berdasarkan dokumen Test Case:
    // Badge role Admin dan User harus memiliki warna/kelas badge yang berbeda secara visual.
    // (BUG-03: di admin.php saat ini keduanya menggunakan 'badge bg-danger', sehingga assertion ini mendeteksi bug tersebut)
    expect(adminBadgeClass).not.toBe(userBadgeClass);
  });

});
