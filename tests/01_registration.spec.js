const { test, expect } = require('@playwright/test');
const { useModuleVideo } = require('./module-recorder');

test.describe('Modul 1: User Registration', () => {

  const getPage = useModuleVideo(test, 'Modul_1_User_Registration.webm');

  // Helper agar ada efek mengetik karakter per karakter (keystroke visual)
  async function typeInput(page, selector, text, delay = 50) {
    const locator = page.locator(selector);
    await locator.click();
    await locator.clear();
    await locator.pressSequentially(text, { delay });
  }

  // Simpan kredensial user baru yang didaftarkan untuk digunakan pada skenario berikutnya
  const uniqueId = Date.now();
  const validUser = {
    name: 'Mahasiswa SQT Ubaya',
    email: `sqt_user_${uniqueId}@ubaya.ac.id`,
    password: 'password' // Tepat 8 karakter (Boundary test)
  };

  test('TC-REG-01: Registrasi akun baru dengan data valid dan password tepat 8 karakter (Positif - Boundary)', async () => {
    const page = getPage();
    // 1. Buka halaman registrasi
    await page.goto('/auth/register');
    await expect(page).toHaveTitle(/Register/i);

    // 2. Isi form dengan animasi mengetik karakter per karakter
    await typeInput(page, 'input[name="name"]', validUser.name);
    await typeInput(page, 'input[name="email"]', validUser.email);
    await typeInput(page, 'input[name="password"]', validUser.password);
    await typeInput(page, 'input[name="confirm_password"]', validUser.password);

    // 3. Submit form
    await page.click('button[type="submit"]');

    // Expected: Diarahkan / tampil form login dengan alert sukses "Registrasi berhasil, silakan login"
    const successAlert = page.locator('.alert-success');
    await expect(successAlert).toBeVisible();
    await expect(successAlert).toContainText('Registrasi berhasil, silakan login');
  });

  test('TC-REG-02: Registrasi dengan field kosong / bypass client validation (Negatif)', async () => {
    const page = getPage();
    await page.goto('/auth/register');

    // Bypass atribut HTML5 'required' untuk menguji validasi server-side
    await page.evaluate(() => {
      document.querySelectorAll('input').forEach(input => input.removeAttribute('required'));
    });

    // Submit form dalam keadaan field kosong
    await page.click('button[type="submit"]');

    // Expected: Tampil pesan error "Semua field harus diisi"
    const errorAlert = page.locator('.alert-danger');
    await expect(errorAlert).toBeVisible();
    await expect(errorAlert).toContainText('Semua field harus diisi');
  });

  test('TC-REG-03: Registrasi dengan format email tidak valid (Negatif)', async () => {
    const page = getPage();
    await page.goto('/auth/register');

    // Ketik nama dan password valid
    await typeInput(page, 'input[name="name"]', 'User Format Email Salah');
    await typeInput(page, 'input[name="password"]', 'password123');
    await typeInput(page, 'input[name="confirm_password"]', 'password123');

    // Ubah tipe input ke text agar string invalid bisa diketik dan dikirim ke backend
    await page.evaluate(() => {
      const emailInput = document.querySelector('input[name="email"]');
      if (emailInput) {
        emailInput.setAttribute('type', 'text');
      }
    });

    // Ketik email invalid karakter demi karakter
    await typeInput(page, 'input[name="email"]', 'bukan_email_valid');

    await page.click('button[type="submit"]');

    // Expected: Validasi server-side menolak dengan pesan error "Format email tidak valid"
    const errorAlert = page.locator('.alert-danger');
    await expect(errorAlert).toBeVisible();
    await expect(errorAlert).toContainText('Format email tidak valid');
  });

  test('TC-REG-04: Registrasi dengan password kurang dari 8 karakter (7 karakter) (Negatif - Boundary)', async () => {
    const page = getPage();
    await page.goto('/auth/register');

    const testEmail = `boundary7_${Date.now()}@ubaya.ac.id`;
    await typeInput(page, 'input[name="name"]', 'User Tujuh Karakter');
    await typeInput(page, 'input[name="email"]', testEmail);
    // Password 7 karakter
    await typeInput(page, 'input[name="password"]', '1234567');
    await typeInput(page, 'input[name="confirm_password"]', '1234567');

    await page.click('button[type="submit"]');

    // Expected: Pesan error "Password harus minimal 8 karakter"
    const errorAlert = page.locator('.alert-danger');
    await expect(errorAlert).toBeVisible();
    await expect(errorAlert).toContainText('Password harus minimal 8 karakter');

    // Verifikasi form persistence (nilai Nama & Email tetap terisi)
    await expect(page.locator('input[name="name"]')).toHaveValue('User Tujuh Karakter');
    await expect(page.locator('input[name="email"]')).toHaveValue(testEmail);
  });

  test('TC-REG-05: Registrasi dengan Password dan Konfirmasi Password tidak cocok (Negatif)', async () => {
    const page = getPage();
    await page.goto('/auth/register');

    await typeInput(page, 'input[name="name"]', 'User Mismatch Password');
    await typeInput(page, 'input[name="email"]', `mismatch_${Date.now()}@ubaya.ac.id`);
    await typeInput(page, 'input[name="password"]', 'Password123');
    await typeInput(page, 'input[name="confirm_password"]', 'Password456');

    await page.click('button[type="submit"]');

    // Expected: Tampil pesan error "Password dan konfirmasi tidak cocok"
    const errorAlert = page.locator('.alert-danger');
    await expect(errorAlert).toBeVisible();
    await expect(errorAlert).toContainText('Password dan konfirmasi tidak cocok');
  });

  test('TC-REG-06: Registrasi menggunakan email yang sudah terdaftar (Negatif)', async () => {
    const page = getPage();
    await page.goto('/auth/register');

    // Gunakan email user yang sudah terdaftar dari TC-REG-01
    await typeInput(page, 'input[name="name"]', 'User Duplikat');
    await typeInput(page, 'input[name="email"]', validUser.email);
    await typeInput(page, 'input[name="password"]', 'Password123');
    await typeInput(page, 'input[name="confirm_password"]', 'Password123');

    await page.click('button[type="submit"]');

    // Expected: Registrasi ditolak dengan pesan "Email sudah terdaftar"
    const errorAlert = page.locator('.alert-danger');
    await expect(errorAlert).toBeVisible();
    await expect(errorAlert).toContainText('Email sudah terdaftar');
  });

  test('TC-REG-07: Akses halaman register saat pengguna sudah login (Positif)', async () => {
    const page = getPage();
    // 1. Login terlebih dahulu menggunakan akun dari TC-REG-01
    await page.goto('/auth/login');
    await typeInput(page, 'input[name="email"]', validUser.email);
    await typeInput(page, 'input[name="password"]', validUser.password);
    await page.click('button[type="submit"]');

    // Pastikan berhasil masuk ke dashboard
    await expect(page).toHaveURL(/.*dashboard/);

    // 2. Coba akses langsung halaman /auth/register saat sudah login
    await page.goto('/auth/register');

    // Expected: Otomatis di-redirect kembali ke dashboard
    await expect(page).toHaveURL(/.*dashboard/);
  });

});
