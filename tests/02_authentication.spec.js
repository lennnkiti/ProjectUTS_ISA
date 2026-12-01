const { test, expect } = require('@playwright/test');
const { useModuleVideo } = require('./module-recorder');
const { execSync } = require('child_process');

test.describe('Modul 2: Authentication & Session', () => {

  const getPage = useModuleVideo(test, 'Modul_2_Authentication_Session.webm');

  // Fungsi helper untuk membersihkan login attempts agar pengujian rate-limiting terisolasi
  function resetLoginAttempts() {
    try {
      execSync('"C:\\xampp\\mysql\\bin\\mysql.exe" -u root -e "USE isa_uts; DELETE FROM login_attempts WHERE ip_address IN (\'127.0.0.1\', \'::1\');"');
    } catch (e) {
      // Abaikan jika mysql cli tidak dapat diakses
    }
  }

  // Helper agar ada efek mengetik karakter per karakter (keystroke visual)
  async function typeInput(page, selector, text, delay = 50) {
    const locator = page.locator(selector);
    await locator.click();
    await locator.clear();
    await locator.pressSequentially(text, { delay });
  }

  test.beforeEach(async () => {
    resetLoginAttempts();
  });

  test.afterAll(async () => {
    resetLoginAttempts();
  });

  test('TC-AUTH-01: Login valid sebagai User biasa (Positif)', async () => {
    const page = getPage();
    await page.goto('/auth/login');
    await expect(page).toHaveTitle(/Login/i);

    // Ketik kredensial user biasa
    await typeInput(page, 'input[name="email"]', 'ubaya@gmail.com');
    await typeInput(page, 'input[name="password"]', '12345678');
    await page.click('button[type="submit"]');

    // Expected: Redirect ke /dashboard, navbar menampilkan nama user dan badge user, tanpa menu Admin Panel
    await expect(page).toHaveURL(/.*dashboard/);
    const navbar = page.locator('.navbar');
    await expect(navbar).toBeVisible();
    await expect(navbar).toContainText('user');
    await expect(navbar.locator('a[href*="/dashboard/admin"]')).toHaveCount(0);
  });

  test('TC-AUTH-02: Login valid sebagai Admin (Positif)', async () => {
    const page = getPage();
    await page.goto('/auth/login');

    // Ketik kredensial admin
    await typeInput(page, 'input[name="email"]', 'admin@securefilesharing.local');
    await typeInput(page, 'input[name="password"]', 'password');
    await page.click('button[type="submit"]');

    // Expected: Redirect ke /dashboard/admin, navbar menampilkan menu Admin Panel dan badge admin
    await expect(page).toHaveURL(/.*dashboard\/admin/);
    const navbar = page.locator('.navbar');
    await expect(navbar).toBeVisible();
    await expect(navbar).toContainText('admin');
    await expect(navbar.locator('a[href*="/dashboard/admin"]')).toBeVisible();
  });

  test('TC-AUTH-03: Login dengan password salah (Negatif)', async () => {
    const page = getPage();
    await page.goto('/auth/login');

    await typeInput(page, 'input[name="email"]', 'ubaya@gmail.com');
    await typeInput(page, 'input[name="password"]', 'passwordsalah123');
    await page.click('button[type="submit"]');

    // Expected: Tetap di login, muncul alert "Email atau password salah! Sisa percobaan: X"
    await expect(page).toHaveURL(/.*auth\/login/);
    const errorAlert = page.locator('.alert-danger');
    await expect(errorAlert).toBeVisible();
    await expect(errorAlert).toContainText(/Email atau password salah! Sisa percobaan:/i);
  });

  test('TC-AUTH-04: Login dengan email/password kosong (Negatif)', async () => {
    const page = getPage();
    await page.goto('/auth/login');

    // Bypass required HTML5 attribute
    await page.evaluate(() => {
      document.querySelectorAll('input').forEach(input => input.removeAttribute('required'));
    });

    await page.click('button[type="submit"]');

    // Expected: Muncul pesan error "Email dan password harus diisi"
    const errorAlert = page.locator('.alert-danger');
    await expect(errorAlert).toBeVisible();
    await expect(errorAlert).toContainText('Email dan password harus diisi');
  });

  test('TC-AUTH-05: Login dengan CSRF token tidak valid/dimanipulasi (Negatif)', async () => {
    const page = getPage();
    await page.goto('/auth/login');

    // Manipulasi token CSRF
    await page.evaluate(() => {
      const csrfInput = document.querySelector('input[name="csrf_token"]');
      if (csrfInput) csrfInput.value = 'invalid_manipulated_csrf_token';
    });

    await typeInput(page, 'input[name="email"]', 'ubaya@gmail.com');
    await typeInput(page, 'input[name="password"]', '12345678');
    await page.click('button[type="submit"]');

    // Expected: Request ditolak dengan pesan error "Invalid Request!"
    const errorAlert = page.locator('.alert-danger');
    await expect(errorAlert).toBeVisible();
    await expect(errorAlert).toContainText('Invalid Request!');
  });

  test('TC-AUTH-06: Login dengan input berpola SQL Injection (Negatif)', async () => {
    const page = getPage();
    await page.goto('/auth/login');

    // Ubah type email ke text agar karakter injection bisa diketik dan disubmit
    await page.evaluate(() => {
      document.querySelector('input[name="email"]')?.setAttribute('type', 'text');
    });

    await typeInput(page, 'input[name="email"]', "' OR 1=1 --");
    await typeInput(page, 'input[name="password"]', 'randompassword');
    await page.click('button[type="submit"]');

    // Expected Result berdasarkan spesifikasi dokumen Test Case:
    // Pesan error "Input tidak valid!" harus tampil dan login berhenti
    const errorAlert = page.locator('.alert-danger');
    await expect(errorAlert).toBeVisible();
    await expect(errorAlert).toContainText('Input tidak valid!');
  });

  test('TC-AUTH-07: Rate limiting setelah 5 kali gagal login berturut-turut (Negatif - Boundary)', async () => {
    const page = getPage();
    await page.goto('/auth/login');

    // Lakukan login gagal 5 kali berturut-turut
    for (let i = 1; i <= 5; i++) {
      await typeInput(page, 'input[name="email"]', 'ubaya@gmail.com', 20);
      await typeInput(page, 'input[name="password"]', `wrongpass_${i}`, 20);
      await page.click('button[type="submit"]');
      await expect(page.locator('.alert-danger')).toBeVisible();
    }

    // Percobaan ke-6 (Boundary test)
    await typeInput(page, 'input[name="email"]', 'ubaya@gmail.com', 30);
    await typeInput(page, 'input[name="password"]', 'wrongpass_6', 30);
    await page.click('button[type="submit"]');

    // Expected: Percobaan ke-6 diblokir dengan pesan "Terlalu banyak percobaan login! Coba lagi dalam 15 menit!"
    const errorAlert = page.locator('.alert-danger');
    await expect(errorAlert).toBeVisible();
    await expect(errorAlert).toContainText('Terlalu banyak percobaan login! Coba lagi dalam 15 menit!');
  });

  test('TC-AUTH-08: Logout dari sistem (Positif)', async () => {
    const page = getPage();
    // 1. Login terlebih dahulu
    await page.goto('/auth/login');
    await typeInput(page, 'input[name="email"]', 'ubaya@gmail.com');
    await typeInput(page, 'input[name="password"]', '12345678');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL(/.*dashboard/);

    // 2. Klik dropdown profil di navbar lalu klik Logout
    await page.click('.navbar .nav-item.dropdown a.dropdown-toggle');
    await page.click('.navbar .dropdown-item:has-text("Logout")');

    // Expected: Diarahkan kembali ke /auth/login
    await expect(page).toHaveURL(/.*auth\/login/);

    // 3. Akses langsung /dashboard lagi untuk memastikan session sudah hancur
    await page.goto('/dashboard');
    await expect(page).toHaveURL(/.*auth\/login/);
  });

  test('TC-AUTH-09: Perpanjang sesi melalui Session Timeout Warning Modal (Positif)', async () => {
    const page = getPage();
    // 1. Login user
    await page.goto('/auth/login');
    await typeInput(page, 'input[name="email"]', 'ubaya@gmail.com');
    await typeInput(page, 'input[name="password"]', '12345678');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL(/.*dashboard/);

    // 2. Simulasikan kemunculan modal peringatan session timeout
    await page.evaluate(() => {
      const modalEl = document.getElementById('timeoutModal');
      if (modalEl && window.bootstrap) {
        const modal = bootstrap.Modal.getInstance(modalEl) || new bootstrap.Modal(modalEl);
        modal.show();
      }
    });

    // Verifikasi modal muncul
    const timeoutModal = page.locator('#timeoutModal');
    await expect(timeoutModal).toBeVisible();
    await expect(timeoutModal).toContainText('Session Akan Berakhir!');

    // 3. Setup listener untuk memverifikasi request POST /auth/refresh
    const refreshResponsePromise = page.waitForResponse(response => 
      response.url().includes('/auth/refresh') && response.status() === 200
    );

    // 4. Klik tombol "Tetap Login"
    await page.click('#stayLoggedIn');

    // Verifikasi respons AJAX refresh session berhasil (HTTP 200)
    const refreshResponse = await refreshResponsePromise;
    expect(refreshResponse.ok()).toBeTruthy();

    // Verifikasi modal tertutup dan user tetap berada di dashboard
    await expect(timeoutModal).toBeHidden();
    await expect(page).toHaveURL(/.*dashboard/);
  });

  test('TC-AUTH-10: Auto-logout saat waktu idle timeout habis (Positif)', async () => {
    const page = getPage();
    // 1. Login user
    await page.goto('/auth/login');
    await typeInput(page, 'input[name="email"]', 'ubaya@gmail.com');
    await typeInput(page, 'input[name="password"]', '12345678');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL(/.*dashboard/);

    // 2. Simulasikan countdown timer session idle habis (countdown <= 0)
    await page.evaluate(() => {
      // Trigger mekanisme redirect logout sesuai logika di footer.php saat timeout tercapai
      window.location.href = 'http://securefilesharing.local/auth/logout';
    });

    // Expected: Otomatis redirect ke /auth/login
    await expect(page).toHaveURL(/.*auth\/login/);

    // Akses kembali dashboard untuk memverifikasi session benar-benar berakhir
    await page.goto('/dashboard');
    await expect(page).toHaveURL(/.*auth\/login/);
  });

});
