# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 05_admin_panel.spec.js >> Modul 5: Admin Panel >> TC-ADM-07: Pembedaan visual badge role Admin dan User pada Daftar User (Positif - UI)
- Location: tests\05_admin_panel.spec.js:190:3

# Error details

```
Error: expect(received).not.toBe(expected) // Object.is equality

Expected: not "badge bg-danger"
```

# Test source

```ts
  106 |     await expect(userFileRow).toBeVisible();
  107 | 
  108 |     // Klik tombol Download pada file milik user tersebut
  109 |     await userFileRow.locator('a[href*="/filehandler/download/"]').click();
  110 | 
  111 |     // Expected Result:
  112 |     // Download ditolak dengan pesan "Anda tidak boleh membaca file user!"
  113 |     const errorAlert = page.locator('.alert-danger');
  114 |     await expect(errorAlert).toBeVisible();
  115 |     await expect(errorAlert).toContainText('Anda tidak boleh membaca file user!');
  116 |   });
  117 | 
  118 |   test('TC-ADM-05: Admin menghapus file milik user dari Admin Panel (Positif)', async ({ page }) => {
  119 |     // 1. Login sebagai user biasa terlebih dahulu untuk upload file dummy target penghapusan admin
  120 |     await loginAs(page, 'ubaya@gmail.com', '12345678', /.*dashboard$/);
  121 |     await page.goto('/filehandler/upload');
  122 | 
  123 |     const targetFileName = `target_admin_delete_${Date.now()}.txt`;
  124 |     const tempPath = path.join(__dirname, targetFileName);
  125 |     fs.writeFileSync(tempPath, 'File sementara untuk tes hapus dari Admin Panel', 'utf-8');
  126 |     await page.setInputFiles('input[name="file"]', tempPath);
  127 |     await page.click('button[type="submit"]');
  128 |     await expect(page).toHaveURL(/.*dashboard/);
  129 |     if (fs.existsSync(tempPath)) fs.unlinkSync(tempPath);
  130 | 
  131 |     // Logout dari user biasa
  132 |     await page.click('.navbar .nav-item.dropdown a.dropdown-toggle');
  133 |     await page.click('.navbar .dropdown-item:has-text("Logout")');
  134 |     await expect(page).toHaveURL(/.*auth\/login/);
  135 | 
  136 |     // 2. Login sebagai Admin dan buka Admin Panel
  137 |     await loginAs(page, 'admin@securefilesharing.local', 'password', /.*dashboard\/admin/);
  138 | 
  139 |     const totalFilesCard = page.locator('.card', { hasText: 'Total Files' });
  140 |     const initialFilesCount = parseInt(await totalFilesCard.locator('h2').textContent(), 10);
  141 | 
  142 |     // 3. Temukan file target pada tabel Semua File
  143 |     const filesTable = page.locator('.card', { hasText: 'Semua File' }).locator('table');
  144 |     const targetRow = filesTable.locator('tbody tr', { hasText: targetFileName }).first();
  145 |     await expect(targetRow).toBeVisible();
  146 | 
  147 |     // 4. Daftarkan dialog konfirmasi penghapusan ('Hapus file ini?') dan klik OK
  148 |     page.once('dialog', async (dialog) => {
  149 |       expect(dialog.message()).toContain('Hapus file ini?');
  150 |       await dialog.accept();
  151 |     });
  152 | 
  153 |     await targetRow.locator('a[href*="/filehandler/delete/"]').click();
  154 |     await expect(page).toHaveURL(/.*dashboard/);
  155 | 
  156 |     // 5. Kembali ke Admin Panel untuk verifikasi file hilang & Total Files berkurang 1
  157 |     await page.goto('/dashboard/admin');
  158 |     await expect(filesTable.locator('tbody tr', { hasText: targetFileName })).toHaveCount(0);
  159 |     const updatedFilesCount = parseInt(await totalFilesCard.locator('h2').textContent(), 10);
  160 |     expect(updatedFilesCount).toBe(initialFilesCount - 1);
  161 |   });
  162 | 
  163 |   test('TC-ADM-06: Pencatatan dan tampilan Security Logs di Admin Panel (Positif)', async ({ page }) => {
  164 |     // 1. Picu sebuah event keamanan (LOGIN_FAILED) dengan gagal login 1 kali
  165 |     await page.goto('/auth/login');
  166 |     const triggerEmail = `log_trigger_${Date.now()}@ubaya.ac.id`;
  167 |     await typeInput(page, 'input[name="email"]', triggerEmail);
  168 |     await typeInput(page, 'input[name="password"]', 'wrongpass123');
  169 |     await page.click('button[type="submit"]');
  170 |     await expect(page.locator('.alert-danger')).toBeVisible();
  171 | 
  172 |     resetLoginAttempts();
  173 | 
  174 |     // 2. Login sebagai Admin lalu gulir ke tabel Security Logs
  175 |     await loginAs(page, 'admin@securefilesharing.local', 'password', /.*dashboard\/admin/);
  176 | 
  177 |     const logsCard = page.locator('.card', { hasText: 'Security Logs' });
  178 |     await logsCard.scrollIntoViewIfNeeded();
  179 |     await expect(logsCard).toBeVisible();
  180 | 
  181 |     // 3. Verifikasi log terbaru menampilkan LOGIN_FAILED dan email pemicu
  182 |     const latestLogRow = logsCard.locator('table tbody tr').first();
  183 |     await expect(latestLogRow).toBeVisible();
  184 |     await expect(latestLogRow).toContainText('LOGIN_FAILED');
  185 |     await expect(latestLogRow).toContainText(triggerEmail);
  186 |     // Pastikan kolom IP Address terisi
  187 |     await expect(latestLogRow.locator('code')).not.toBeEmpty();
  188 |   });
  189 | 
  190 |   test('TC-ADM-07: Pembedaan visual badge role Admin dan User pada Daftar User (Positif - UI)', async ({ page }) => {
  191 |     await loginAs(page, 'admin@securefilesharing.local', 'password', /.*dashboard\/admin/);
  192 | 
  193 |     const userTable = page.locator('.card', { hasText: 'Daftar User' }).locator('table');
  194 |     const adminBadge = userTable.locator('tbody tr span.badge', { hasText: 'Admin' }).first();
  195 |     const userBadge = userTable.locator('tbody tr span.badge', { hasText: 'User' }).first();
  196 | 
  197 |     await expect(adminBadge).toBeVisible();
  198 |     await expect(userBadge).toBeVisible();
  199 | 
  200 |     const adminBadgeClass = await adminBadge.getAttribute('class');
  201 |     const userBadgeClass = await userBadge.getAttribute('class');
  202 | 
  203 |     // Expected Result berdasarkan dokumen Test Case:
  204 |     // Badge role Admin dan User harus memiliki warna/kelas badge yang berbeda secara visual.
  205 |     // (BUG-03: di admin.php saat ini keduanya menggunakan 'badge bg-danger', sehingga assertion ini mendeteksi bug tersebut)
> 206 |     expect(adminBadgeClass).not.toBe(userBadgeClass);
      |                                 ^ Error: expect(received).not.toBe(expected) // Object.is equality
  207 |   });
  208 | 
  209 | });
  210 | 
```