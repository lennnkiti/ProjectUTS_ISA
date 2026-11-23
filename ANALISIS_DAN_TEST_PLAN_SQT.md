# DOKUMEN ANALISIS FITUR & TEST PLAN SOFTWARE QUALITY AND TESTING (SQT)
## PROYEK UJI MUTU & KERENTANAN PADA APLIKASI SECURE FILE SHARING SYSTEM (UTS ISA)

---

**Mata Kuliah:** Software Quality and Testing (SQT)  
**Kelompok Proyek Asal:** PriaSurabaya (Teknik Informatika UBAYA)  
**Target Pengujian:** Secure File Sharing System (Web Application berbasis PHP MVC Native)  
**Fokus Pengujian:** Analisis 7 Fitur Utama, User Flow, Business Logic, Batasan Input (BVA/EP), Test Plan, & Analisis Vulnerability / Failure (Minimal 5 dari 7 Fitur Rusak / Cacat)

---

## BAGIAN I: ANALISIS 7 FITUR SISTEM YANG DIUJI

Pada bagian ini, dilakukan dekonstruksi mendalam terhadap 7 fitur utama pada sistem Secure File Sharing System, mencakup:
1. **Pemetaan Alur Pengguna (User Flow)**
2. **Analisis Aturan Bisnis (Business Logic)**
3. **Penentuan Batasan Input (Valid vs. Tidak Valid)** menggunakan teknik *Equivalence Partitioning* (EP) dan *Boundary Value Analysis* (BVA).
4. **Identifikasi Kerentanan / Cacat Logika (Vulnerabilities & Broken Behaviors)** yang menyebabkan kegagalan sistem.

---

### FITUR 1: REGISTRASI PENGGUNA BARU (USER REGISTRATION)

#### 1.1 Pemetaan Alur Pengguna (User Flow)
```
[Pengguna] -> Mengakses '/auth/register' -> Form Registrasi Ditampilkan
    |
    v
[Input Data] -> Mengisi Nama, Email, Password, Konfirmasi Password
    |
    v
[Klik 'Daftar Sekarang'] -> Request POST dikirim ke Controller 'Auth::register'
    |
    +---> [Validasi Gagal] (Kosong, Format Email Salah, Pass < 8, Mismatch, Email Duplikat)
    |          |
    |          v
    |     Tampilkan Form Registrasi kembali dengan pesan Error
    |
    +---> [Validasi Lolos]
               |
               v
          Simpan Data ke Database (Password di-hash Bcrypt)
               |
               v
          Tampilkan Form Login ('/auth/login') dengan Notifikasi Sukses
```

#### 1.2 Business Logic
1. Semua kolom input (`name`, `email`, `password`, `confirm_password`) wajib diisi (tidak boleh kosong atau whitespace semata).
2. Format email harus memenuhi standar RFC 5322 (`filter_var($email, FILTER_VALIDATE_EMAIL)`).
3. Kata sandi minimal harus terdiri dari 8 karakter (`strlen($password) >= 8`).
4. Nilai `password` harus identik dengan `confirm_password`.
5. Alamat email harus unik; pendaftaran ditolak jika email sudah terdaftar di tabel `user`.
6. Password disimpan menggunakan algoritma hashing Blowfish/Bcrypt (`password_hash($password, PASSWORD_BCRYPT)`).

#### 1.3 Batasan Input (Valid vs. Tidak Valid)
| Parameter Input | Partisi Valid (Equivalence Partitioning & BVA) | Partisi Tidak Valid (Invalid Inputs & Boundary) |
| :--- | :--- | :--- |
| **Nama Lengkap (`name`)** | String alfabetik 1–100 karakter (contoh: `Budi Santoso`, `John Doe`) | Kosong (`""`), hanya spasi (`"   "`), atau injeksi payload HTML/XSS (`<script>alert(1)</script>`) |
| **Alamat Email (`email`)** | Format email baku yang belum terdaftar (contoh: `user@example.com`, `john.doe@mail.ubaya.ac.id`) | Format email tidak baku (tanpa `@`, tanpa domain: `budi@`, `budi.com`), atau email yang sudah ada di tabel `user` |
| **Kata Sandi (`password`)** | Panjang $\ge$ 8 karakter (BVA batas valid: 8 karakter, contoh: `P@ssw0rd`, `Rahasia1234`) | Panjang $\le$ 7 karakter (BVA batas invalid: 7 karakter, contoh: `Pass123`), string kosong (`""`) |
| **Konfirmasi Pass (`confirm_password`)** | String identik persis dengan kolom `password` | Karakter berbeda satu huruf pun (contoh: `P@ssw0rd` vs `P@ssw0rd_beda`) |

#### 1.4 Temuan Vulnerability / Cacat Logika (STATUS: RUSAK / VULNERABLE ⚠️)
- **Vulnerability - Missing CSRF Protection:**  
  Berbeda dengan method `login()` yang mengecek CSRF token, method `register()` **sama sekali tidak menerapkan pengecekan CSRF token** (`validateCSRFToken`). Hal ini memungkinkan penyerang membuat serangan *Cross-Site Request Forgery* untuk mendaftarkan akun secara otomatis atas nama orang lain.
- **Vulnerability - Weak Password Policy:**  
  Sistem hanya memvalidasi panjang $\ge 8$ karakter, tetapi tidak mewajibkan kombinasi huruf besar, angka, atau simbol (rentan serangan kamus/brute-force).

---

### FITUR 2: AUTENTIKASI PENGGUNA & PROTEKSI BRUTE FORCE (LOGIN & RATE LIMITING)

#### 2.1 Pemetaan Alur Pengguna (User Flow)
```
[Pengguna] -> Mengakses '/auth/login' -> Form Login & CSRF Token Digenerate
    |
    v
[Input Kredensial] -> Mengisi Email dan Password -> Klik Tombol 'Login'
    |
    v
[Controller Auth::login]
    |
    +---> [Cek CSRF Token Gagal] -> Tampilkan 'Invalid Request!' -> STOP
    |
    +---> [Cek Rate Limiting (>= 5 Gagal dalam 15 Menit)]
    |          |
    |          v (BUG DISINI!)
    |     [Tampilkan Error 'Terlalu banyak percobaan!'] -> NAMUN KODE TETAP JALAN KE BAWAH!
    |
    +---> [Cek Anti-SQL Injection]
    |          |
    |          v (BUG DISINI!)
    |     [Tampilkan Error 'Input tidak valid!'] -> NAMUN KODE TETAP JALAN KE BAWAH!
    |
    +---> [Query DB & Verifikasi Bcrypt]
               |
               +---> [Kredensial Cocok] -> Set Session (`user_id`, `role`) -> Redirect Dashboard / Admin
               |
               +---> [Kredensial Salah] -> Catat di `login_attempts` -> Hitung Sisa Percobaan -> Tampilkan Error
```

#### 2.2 Business Logic
1. Sesi aktif akan langsung dialihkan ke dashboard (`dashboard` untuk user biasa, `dashboard/admin` untuk admin).
2. Setiap pengiriman form login wajib menyertakan token CSRF yang valid yang dicocokkan dengan sesi.
3. Alamat IP yang gagal login sebanyak 5 kali berturut-turut dalam jangka waktu 15 menit harus diblokir (*Rate Limited*).
4. Kredensial diverifikasi terhadap database menggunakan fungsi `password_verify()`.

#### 2.3 Batasan Input (Valid vs. Tidak Valid)
| Parameter Input | Partisi Valid | Partisi Tidak Valid |
| :--- | :--- | :--- |
| **Email (`email`)** | Email terdaftar di database (contoh: `user@example.com`, `admin@example.com`) | Email tidak terdaftar, format email salah, atau string injeksi SQL (`' OR '1'='1`) |
| **Password (`password`)** | Password yang cocok persis dengan hash Bcrypt di DB (`password123`) | Password keliru, password kosong, atau string bypass SQL |
| **Frekuensi Login (IP)** | 1 sampai 4 kali percobaan gagal dalam 15 menit (Sisa percobaan: 4, 3, 2, 1) | Percobaan ke-5 dan seterusnya dari IP yang sama (Batas BVA: 5 percobaan gagal) |

#### 2.4 Temuan Vulnerability / Cacat Logika (STATUS: RUSAK / VULNERABLE ⚠️)
- **CRITICAL DEFECT - Rate Limiting & SQLi Control Flow Bypass:**  
  Pada file [Auth.php](file:///c:/Kuliah/Software%20Quality%20and%20Testing/ProjectUTS_ISA/app/controllers/Auth.php#L40-L54), ketika kondisi `isRateLimited($ip)` bernilai `true` atau `detectSQLInjection()` mendeteksi pola berbahaya, sistem memanggil `$this->view('auth/login', [...])` **tanpa ada perintah `return;`**.
- **Dampak Fatal:** Eksekusi kode PHP terus berjalan ke baris bawahnya (*fall-through*). Jika penyerang memasukkan kredensial yang valid saat dalam kondisi diblokir, penyerang **tetap dapat login**, atau sistem mencatat percobaan gagal baru dan menghasilkan galat antarmuka yang membingungkan. Mekanisme Rate Limiter rusak total!

---

### FITUR 3: PENGUNGGAHAN BERKAS & ENKRIPSI OTOMATIS (FILE UPLOAD & ENCRYPTION)

#### 3.1 Pemetaan Alur Pengguna (User Flow)
```
[Pengguna Terautentikasi] -> Akses '/filehandler/upload' -> Form Upload Berkas
    |
    v
[Pilih Berkas & Klik 'Upload File'] -> Kirim Berkas melalui `multipart/form-data`
    |
    v
[Controller FileHandler::upload]
    |
    +---> [Cek Ekstensi Berkas via Blacklist: php, exe, sh, bat, cmd, js]
    |          |
    |          v
    |     [Ekstensi Masuk Blacklist] -> Tolak Upload, Tampilkan 'Tipe file tidak diperbolehkan!'
    |
    +---> [Ekstensi Tidak Masuk Blacklist]
               |
               v
          1. Enkripsi isi berkas dengan AES-256-CBC
          2. Generate nama unik berkas fisik `.enc`
          3. Simpan berkas terenkripsi ke direktori `uploads/`
          4. Hitung Hash SHA-256 dari berkas `.enc`
          5. Simpan metadata ke tabel `files`
          6. Redirect ke '/dashboard' dengan notifikasi sukses
```

#### 3.2 Business Logic
1. Hanya pengguna terotentikasi yang dapat mengunggah berkas.
2. File diuji terhadap daftar hitam ekstensi: `['php', 'exe', 'sh', 'bat', 'cmd', 'js']`.
3. Berkas yang lolos dienkripsi menggunakan AES-256-CBC dengan IV dinamis 16-byte.
4. Berkas fisik disimpan dengan nama acak dan ekstensi `.enc` di direktori tertutup.
5. Checksum integritas dihitung menggunakan SHA-256 dan disimpan ke database.

#### 3.3 Batasan Input (Valid vs. Tidak Valid)
| Parameter Input | Partisi Valid | Partisi Tidak Valid |
| :--- | :--- | :--- |
| **Ekstensi File** | Berkas dokumen dan gambar umum: `.txt`, `.pdf`, `.docx`, `.jpg`, `.png` | Ekstensi terlarang pada blacklist: `.exe`, `.php`, `.sh`, `.bat`, `.cmd`, `.js` |
| **Ukuran Berkas** | $1 \text{ Byte} \le \text{Ukuran} \le 20 \text{ MB}$ (BVA batas wajar upload) | $0 \text{ Byte}$ (berkas kosong) atau $> 20 \text{ MB}$ (melebihi konfigurasi php.ini) |
| **Keberadaan File** | Array `$_FILES['file']` valid dengan status `UPLOAD_ERR_OK` | Tidak ada file yang dipilih (`UPLOAD_ERR_NO_FILE` / code 4) |

#### 3.4 Temuan Vulnerability / Cacat Logika (STATUS: RUSAK / VULNERABLE ⚠️)
- **CRITICAL SECURITY FLAW - Incomplete Blacklist & Lack of MIME-Type Sniffing:**  
  Sistem hanya memvalidasi string ekstensi menggunakan *Blacklist*, bukan *Whitelist*, dan **sama sekali tidak memeriksa tipe MIME atau Magic Bytes biner berkas**.
- **Celah Serangan:**  
  Penyerang dapat dengan mudah mengunggah berkas berbahaya dengan ekstensi alternatif seperti `.phtml`, `.php5`, `.phar`, `.shtml`, atau `.html` (untuk serangan *Stored XSS / Phishing*) dan berkas `.svg` (mengandung payload XML Injection). Berkas-berkas berbahaya ini lolos 100% dan tersimpan di server!

---

### FITUR 4: PENGUNDUHAN BERKAS & VERIFIKASI INTEGRITAS (DOWNLOAD & INTEGRITY CHECK)

#### 4.1 Pemetaan Alur Pengguna (User Flow)
```
[Pengguna Terautentikasi] -> Akses '/dashboard' -> Melihat Tabel Berkas Milik Sendiri
    |
    v
[Klik Tombol 'Download'] -> Request GET '/filehandler/download/{fileId}'
    |
    v
[Controller FileHandler::download]
    |
    +---> [Cek Kepemilikan Berkas] -> Query `getFileByIdAndUser($fileId, $_SESSION['user_id'])`
    |          |
    |          v (Bukan Milik User)
    |     Hentikan Program via `die('File tidak ditemukan atau bukan milik Anda!')`
    |
    +---> [Cek Keberadaan Berkas Fisik `.enc` di Disk]
    |          |
    |          v (File Hilang)
    |     Hentikan Program via `die('File fisik tidak ditemukan!')`
    |
    +---> [Cek Integritas: Hash SHA-256 Berkas Fisik vs Hash di Database]
    |          |
    |          v (Hash Tidak Cocok / File Dimodifikasi)
    |     Log Security Event -> Hentikan Program via `die('Integrity Check Gagal!')`
    |
    +---> [Integritas Cocok]
               |
               v
          Dekripsi Berkas dengan AES-256-CBC -> Stream ke Browser dengan Header Unduhan
```

#### 4.2 Business Logic
1. Pengguna hanya berhak mengunduh berkas miliknya sendiri (Pemeriksaan ID User pada sesi).
2. Sistem memeriksa eksistensi fisik berkas `.enc` di storage server.
3. Sistem menghitung ulang hash SHA-256 berkas terenkripsi dan membandingkannya dengan nilai di database menggunakan `hash_equals()`.
4. Jika berkas telah dimanipulasi secara ilegal di server (*tampered*), unduhan wajib dibatalkan dan insiden dicatat ke log.
5. Berkas didekripsi secara *on-the-fly* menggunakan IV yang tersimpan dan dikirimkan dengan nama berkas asli.

#### 4.3 Batasan Input (Valid vs. Tidak Valid)
| Parameter Input | Partisi Valid | Partisi Tidak Valid |
| :--- | :--- | :--- |
| **ID Berkas (`fileId`)** | Integer positif yang sesuai dengan ID berkas milik user yang sedang aktif | ID milik user lain (skenario IDOR), ID non-numerik, string negatif, atau ID yang tidak ada di database |
| **Integritas Berkas Fisik** | Nilai hash SHA-256 berkas `.enc` sama persis dengan kolom `file_hash` di database | Nilai hash tidak cocok (isi berkas di disk telah dimodifikasi atau terserang bit-flip) |

#### 4.4 Temuan Vulnerability / Cacat Logika (STATUS: RUSAK / VULNERABLE ⚠️)
- **DEFECT - Poor Error Handling & Denial of Service via `die()`:**  
  Ketika terjadi kesalahan (file bukan milik user, file hilang, atau hash mismatch), sistem memanggil perintah PHP `die(...)` yang menghentikan seluruh aliran aplikasi secara mendadak. Hal ini merusak *User Experience* (UX) dan tidak memberikan kesempatan navigasi kembali ke dashboard bagi pengguna yang sah jika terjadi anomali transmisi.

---

### FITUR 5: BERBAGI TAUTAN AMAN & LOGIKA KEDALUWARSA (PUBLIC SECURE SHARE LINK)

#### 5.1 Pemetaan Alur Pengguna (User Flow)
```
[Pengguna] -> Di Dashboard klik 'Share' -> Pilih Durasi (1 jam) -> Token Digenerate
    |
    v
[Link Berbagi Dibuat] -> URL: 'http://.../filehandler/shared/{token}'
    |
    v
[Penerima / Tamu Eksternal] -> Membuka Tautan Berbagi di Browser Tanpa Login
    |
    v
[Controller FileHandler::__construct]
    |
    v (FATAL BUG DISINI!)
[Cek 'requireLogin()'] -> Sesi Tidak Ditemukan -> REDIRECT KE '/auth/login'
    |
    v
Penerima Tamu TIDAK BISA Mengunduh Berkas! (FITUR RUSAK TOTAL!)
```

#### 5.2 Business Logic (Ekspektasi Bisnis)
1. Pemilik file dapat membuat tautan publik untuk membagikan file ke pihak eksternal tanpa perlu akun.
2. Tautan dibekali token kriptografis unik 32-karakter dan batas kadaluarsa (`expired_at`).
3. Tamu yang memiliki token yang valid dan belum kadaluarsa dapat mengunduh berkas terdekripsi secara langsung.
4. Token yang tidak ditemukan di database harus ditolak ("Link tidak valid").
5. Token yang waktu kadaluarsanya telah lewat (`expired_at < NOW()`) harus ditolak ("Link sudah expired").

#### 5.3 Batasan Input (Valid vs. Tidak Valid)
| Parameter Input | Partisi Valid | Partisi Tidak Valid |
| :--- | :--- | :--- |
| **Token Berbagi (`token`)** | Token 32 karakter hexadecimal acak yang tersimpan aktif di tabel `shared_link` | Token acak buatan yang tidak ada di database (contoh: `token_palsu_12345`), token kosong, atau token rusak |
| **Waktu Akses (`timestamp`)** | $\text{Waktu Sekarang} \le \text{Waktu Expired}$ (contoh: diakses dalam 1 jam setelah dibuat) | $\text{Waktu Sekarang} > \text{Waktu Expired}$ (BVA batas kadaluarsa: $T_{\text{expired}} + 1 \text{ detik}$) |

#### 5.4 Temuan Vulnerability / Cacat Logika (STATUS: RUSAK TOTAL / BROKEN ❌)
- **CRITICAL BROKEN FEATURE - Public Shared Link Completely Inaccessible to Guests:**  
  Pada file [FileHandler.php](file:///c:/Kuliah/Software%20Quality%20and%20Testing/ProjectUTS_ISA/app/controllers/FileHandler.php#L10-L12), method `__construct()` menerapkan pemanggilan `$this->requireLogin()` tanpa pengecualian!
- **Dampak:** Karena fungsi `shared($token)` berada di dalam controller yang sama, **pihak luar atau tamu yang menerima tautan berbagi tidak akan pernah bisa mengakses tautan tersebut** karena langsung dipaksa login ke `/auth/login`. Fitur berbagi publik rusak 100%!

---

### FITUR 6: PENGHAPUSAN BERKAS & PEMBERSIHAN DISK (FILE DELETION & DISK CLEANUP)

#### 6.1 Pemetaan Alur Pengguna (User Flow)
```
[Pengguna Terautentikasi] -> Di Dashboard melihat daftar file
    |
    v
[Klik Tombol 'Hapus'] -> Link mengarah ke GET '/filehandler/delete/{fileId}'
    |
    v
[Controller FileHandler::delete]
    |
    +---> Cek Kepemilikan Berkas di Database
    |
    +---> Hapus Berkas Fisik `.enc` di Storage Server (`unlink($savePath)`)
    |
    +---> Hapus Record Metadata dari Database
    |
    +---> Redirect kembali ke '/dashboard'
```

#### 6.2 Business Logic
1. Pengguna hanya dapat menghapus berkas miliknya sendiri (atau admin dapat menghapus semua berkas).
2. Penghapusan harus membersihkan catatan di database dan menghapus berkas fisik `.enc` di disk server secara permanen.

#### 6.3 Batasan Input (Valid vs. Tidak Valid)
| Parameter Input | Partisi Valid | Partisi Tidak Valid |
| :--- | :--- | :--- |
| **ID Berkas (`fileId`)** | Integer positif ID berkas milik akun pengguna yang aktif | ID berkas milik orang lain, ID fiktif, karakter alfanumerik (`abc`), atau input negatif |
| **Metode HTTP Request** | Seharusnya hanya HTTP POST/DELETE dengan CSRF Token | **Saat ini: HTTP GET sembarangan diizinkan!** |

#### 6.4 Temuan Vulnerability / Cacat Logika (STATUS: RUSAK / VULNERABLE ⚠️)
- **CRITICAL VULNERABILITY - Arbitrary File Deletion via CSRF & Unprotected GET:**  
  Aksi penghapusan berkas dirancang menggunakan metode **HTTP GET** (`/filehandler/delete/1`) tanpa validasi token CSRF sama sekali.
- **Dampak:** Penyerang dapat menyematkan tag gambar tersembunyi `<img src="http://securefilesharing.local/filehandler/delete/5">` di forum, email, atau chat. Ketika korban yang sedang login membuka tautan tersebut, browser korban akan otomatis menghapus berkas miliknya tanpa peringatan maupun persetujuan!

---

### FITUR 7: PANEL ADMINISTRATOR & DATA MASKING (ADMIN PANEL & LEAST PRIVILEGE)

#### 7.1 Pemetaan Alur Pengguna (User Flow)
```
[Pengguna Terotentikasi] -> Akses '/dashboard/admin'
    |
    +---> [Bukan Role Admin] -> Ditolak / Redirect ke Dashboard User
    |
    +---> [Role Admin]
               |
               v
          Tampilkan Statistik (Total User, Total File)
          Tampilkan Tabel Pengguna (Email disensor / Masking)
          Tampilkan Tabel Semua Berkas (Hash & Nama Encrypted disensor)
          Tampilkan Tombol 'Download' dan 'Hapus' pada tiap baris file
               |
               v (FATAL BUG DISINI!)
          [Admin Klik Tombol 'Download'] -> Request '/filehandler/download/{id}'
               |
               v
          Sistem Menghantam `die('Anda tidak boleh membaca file user!')`
```

#### 7.2 Business Logic
1. Hanya akun ber-role `admin` yang dapat mengakses halaman `/dashboard/admin`.
2. Admin berhak melihat statistik sistem, daftar user, dan log keamanan.
3. Demi privasi (*Least Privilege*), email dan hash pada tabel disamarkan (*Data Masking*).
4. Administrator dilarang membaca atau mengunduh isi file privat milik user biasa.

#### 7.3 Batasan Input (Valid vs. Tidak Valid)
| Parameter Input | Partisi Valid | Partisi Tidak Valid |
| :--- | :--- | :--- |
| **Role Sesi Pengguna** | Akun dengan nilai `role = 'admin'` di sesi | Akun dengan nilai `role = 'user'` atau pengunjung tanpa sesi login |
| **Hak Unduh Berkas** | Hanya berkas milik admin sendiri | Berkas milik pengguna lain (seharusnya tombol tidak ditampilkan) |

#### 7.4 Temuan Vulnerability / Cacat Logika (STATUS: RUSAK / DEFECTIVE ❌)
- **CRITICAL UI & LOGIC DEFECT - Broken Download Action in Admin Table:**  
  Pada file [admin.php](file:///c:/Kuliah/Software%20Quality%20and%20Testing/ProjectUTS_ISA/app/views/dashboard/admin.php#L140-L143), sistem merender tombol hijau **Download (`<i class="bi bi-download"></i>`)** pada setiap baris file pengguna. Namun ketika admin mengeklik tombol tersebut, controller [FileHandler.php](file:///c:/Kuliah/Software%20Quality%20and%20Testing/ProjectUTS_ISA/app/controllers/FileHandler.php#L118) mengeksekusi:  
  `die('<div class="alert alert-danger">Anda tidak boleh membaca file user!</div>');`.
- **Dampak:** Antarmuka web rusak (*Broken UI Flow*), menampilkan tombol aksi yang secara inheren mematikan aplikasi dan menampilkan pesan error mentah.

---

### RINGKASAN EVALUASI CACAT / KERUSAKAN (6 DARI 7 FITUR CACAT / RUSAK)

| No | Modul / Fitur yang Diuji | Status Kelayakan Mutu | Jenis Kerusakan / Vulnerability Utama |
| :---: | :--- | :---: | :--- |
| 1 | **Registrasi Pengguna** | **VULNERABLE ⚠️** | Hilangnya proteksi CSRF & ketiadaan aturan kompleksitas password |
| 2 | **Login & Rate Limiting** | **RUSAK / VULNERABLE ⚠️** | Fall-through logic bug pada controller yang menyebabkan bypass rate limit |
| 3 | **Upload File & Enkripsi** | **VULNERABLE ⚠️** | Incomplete blacklist; file `.phtml`/`.html`/`.svg` lolos tanpa cek MIME |
| 4 | **Download & Integritas** | **PASS DENGAN CACAT ⚠️** | Penanganan galat fatal `die()` yang mematikan web server/aplikasi |
| 5 | **Public Share Link** | **RUSAK TOTAL ❌** | Filter login global memblokir tamu dari mengunduh berkas publik |
| 6 | **Penghapusan File** | **VULNERABLE ⚠️** | Arbitrary File Deletion via unauthenticated HTTP GET / CSRF |
| 7 | **Admin Panel** | **RUSAK / CACAT ❌** | Tombol unduh di UI memicu fatal error `die()` bagi administrator |

> **Kesimpulan Awal:** Sebanyak **6 dari 7 fitur (85.7%) terbukti rusak, cacat, atau memiliki kerentanan keamanan kritis**, melampaui target minimal 5 dari 7 fitur rusak/gagal yang diharapkan dalam penugasan SQT!

---

## BAGIAN II: ANALISIS PERENCANAAN PENGUJIAN (TEST PLAN)

### 1. Ruang Lingkup Pengujian (Test Scope)
#### A. In-Scope (Modul yang Diuji):
1. **Modul Autentikasi & Registrasi:** Pengujian form pendaftaran, batasan panjang password, konfirmasi password, validasi CSRF, dan pencegahan duplikasi email.
2. **Modul Keamanan Akses & Rate Limiter:** Pengujian kegagalan berulang, pemblokiran IP, deteksi SQL Injection, dan pengujian kebocoran alur (*control flow leak*).
3. **Modul Pengelolaan Berkas (Upload & Enkripsi):** Pengujian enkripsi AES-256, verifikasi berkas `.enc`, dan bypass ekstensi file (Blacklist vs Whitelist).
4. **Modul Integritas & Dekripsi (Download):** Pengujian kesesuaian hash SHA-256, deteksi manipulasi fisik (*tampering*), dan mekanisme *error handling*.
5. **Modul Berbagi File (Public Link):** Pengujian pengunduhan oleh pengguna tamu (*unauthenticated*), token acak/palsu, dan token kadaluarsa (*expired*).
6. **Modul Penghapusan & Kebersihan Storage:** Pengujian konsistensi database terhadap disk server dan celah CSRF pada penghapusan via HTTP GET.
7. **Modul Panel Administrator & RBAC:** Pengujian pemisahan hak akses (*Least Privilege*), penyamaran data sensitif (*Data Masking*), dan validasi tombol aksi di antarmuka admin.

#### B. Out-of-Scope (Tidak Termasuk Ruang Lingkup):
- Pengujian performa beban tinggi (*Load & Stress Testing*) di atas 10.000 concurrent user.
- Pengujian kompatibilitas pada browser legendaris (Internet Explorer 11).
- Audit keamanan tingkat kernel sistem operasi atau jaringan infrastruktur hosting fisik.

---

### 2. Jadwal dan Timeline Pelaksanaan Pengujian (Scheduling)
Pengujian direncanakan mengikuti siklus hidup pengujian perangkat lunak (*Software Testing Life Cycle* - STLC) selama rentang waktu pengerjaan proyek akhir:

```
+-----------------------------------------------------------------------------+
| JADWAL EKSEKUSI PENGUJIAN SQT (GANTT CHART TIMELINE)                        |
+------------------------------------+----+----+----+----+----+----+----+----+
| Aktivitas / Fase STLC              | H1 | H2 | H3 | H4 | H5 | H6 | H7 | H8 |
+------------------------------------+----+----+----+----+----+----+----+----+
| 1. Analisis Kebutuhan & Arsitektur | ██ |    |    |    |    |    |    |    |
| 2. Perumusan Test Plan & Lingkup   |    | ██ |    |    |    |    |    |    |
| 3. Desain Test Scenario & Test Case|    |    | ██ | ██ |    |    |    |    |
| 4. Setup Test Env & Seeding DB     |    |    |    | ██ |    |    |    |    |
| 5. Otomasi Skrip Uji (Playwright)  |    |    |    |    | ██ | ██ |    |    |
| 6. Eksekusi Uji & Rekam Kegagalan  |    |    |    |    |    |    | ██ |    |
| 7. Analisis Defect & Laporan Akhir |    |    |    |    |    |    |    | ██ |
+------------------------------------+----+----+----+----+----+----+----+----+
```

| Hari | Fase STLC | Aktivitas Utama & Output yang Dihasilkan |
| :---: | :--- | :--- |
| **H1** | Requirement Analysis | Membedah kode sumber PHP MVC UTS ISA, skema database `isa_uts`, dan memetakan alur 7 fitur. |
| **H2** | Test Planning | Menyusun dokumen Test Plan, menentukan metrik kelulusan, batasan lingkungan, dan jadwal. |
| **H3-H4** | Test Case Design | Menurunkan skenario uji Black-Box (EP & BVA) serta merancang skenario pengujian kerentanan (*Exploitation Test Cases*). |
| **H4** | Environment Setup | Konfigurasi server lokal, seeding kredensial akun uji (`user`, `admin`), dan instalasi Playwright. |
| **H5-H6** | Automation Scripting | Menyusun file otomasi pengujian Playwright (`tests/*.spec.js`) yang menguji 7 fitur secara terpisah. |
| **H7** | Execution & Logging | Menjalankan seluruh test suite, mengumpulkan log kegagalan, screenshot bukti cacat, dan video rekaman. |
| **H8** | Reporting & Review | Menyusun Bab 1 s.d. Bab 5 Laporan Akhir SQT serta rekomendasi perbaikan kualitas berbasis ISO 25010. |

---

### 3. Kebutuhan Lingkungan & Data Uji (Test Environment & Data)

#### A. Lingkungan Perangkat Keras (Hardware Specifications):
- **CPU:** AMD Ryzen 7 / Intel Core i7 (8 Cores, 16 Threads).
- **RAM:** 16 GB DDR4/DDR5 High Speed.
- **Penyimpanan:** NVMe SSD dengan sisa ruang kosong minimal 10 GB.

#### B. Lingkungan Perangkat Lunak (Software Stack):
- **Sistem Operasi:** Microsoft Windows 11 64-bit.
- **Interpreter Backend:** PHP 8.2+ / PHP 8.5 (dengan ekstensi `pdo_mysql`, `openssl`, `mbstring`).
- **Database Server:** MySQL Community Server 8.0 (Port 3306), Database: `isa_uts`.
- **Runtime Automasi:** Node.js v20+ / v24.22.0 LTS & npm package manager.
- **Automation Framework:** `@playwright/test` v1.65+ dengan browser Chromium.
- **Target URL Aplikasi:** `http://127.0.0.1:8000` atau `http://securefilesharing.local`.

#### C. Data Uji (Test Data Fixtures):
1. **Kredensial Uji Terdaftar:**
   - User Biasa: `user@example.com` / `password123` (Role: `user`)
   - Administrator: `admin@example.com` / `password123` (Role: `admin`)
2. **Kredensial Uji Dinamis & Negatif:**
   - Email Unik Baru: `tester_<timestamp>@example.com`
   - Password Pendek (BVA Invalid): `Pass123` (7 karakter)
   - Password Konfirmasi Mismatch: `Password123` vs `PasswordBeda`
   - Payload SQL Injection: `' OR 1=1 --`
3. **Berkas Uji Fungsional & Keamanan:**
   - Dokumen Valid: `sample_doc.txt` (teks biasa rahasia untuk uji enkripsi).
   - Berkas Eksekutabel Terlarang: `malicious_file.exe` (untuk uji filter ekstensi).
   - Berkas Payload Bypass: `script_payload.phtml` / `test_xss.html` (untuk membuktikan kerentanan upload).

---

### 4. Pemilihan Tools Automation Testing & Perbandingan Mendalam

Untuk menguji web aplikasi dengan alur kerja pertukaran berkas terenkripsi, dilakukan studi komparasi antara 3 alat otomasi terpopuler di industri: **Playwright**, **Selenium WebDriver**, dan **Cypress**.

| Dimensi Penilaian | **Playwright** (Pilihan Terbaik) | **Selenium WebDriver** | **Cypress** |
| :--- | :--- | :--- | :--- |
| **Mekanisme Penanganan Unduhan File (File Download)** | **Native Event Handling**: Memiliki listener `page.waitForEvent('download')` yang mampu menangkap file stream secara presisi di memory tanpa dialog OS. | **Rumit**: Memerlukan konfigurasi profil preferensi browser lokal dan pemantauan folder direktori unduhan secara manual. | **Terbatas**: Memerlukan plugin eksternal pihak ketiga (`cypress-downloadfile`) dan sulit membaca berkas biner secara langsung. |
| **Arsitektur Komunikasi** | **WebSocket Langsung (CDP)**: Sangat cepat, minim latensi, dan mendukung eksekusi dua arah (*bidirectional*). | **HTTP JSON Wire Protocol**: Lebih lambat karena setiap perintah merupakan request HTTP terpisah ke driver binary perantara. | **In-Browser Execution**: Berjalan di dalam iframe/DOM yang sama dengan aplikasi yang diuji. |
| **Stabilitas & Auto-Wait** | **Bawaan & Otomatis**: Secara cerdas menunggu elemen siap (*actionability checks*) sebelum melakukan klik/fill. | **Manual**: Memerlukan penulisan berulang `WebDriverWait` atau `Thread.sleep` yang memicu *flaky tests*. | **Bawaan**: Memiliki mekanisme retry assertion otomatis. |
| **Dukungan Multi-Tab / Multi-Role** | **Penuh (Native Multi-Context)**: Sangat mudah menguji skenario User membagikan file dan Tamu/Guest membukanya di sesi berbeda. | **Mendukung**, namun pengelolaan perpindahan window handle (`driver.switchTo()`) rumit. | **Tidak Mendukung Multi-Tab**: Cypress membatasi pengujian hanya dalam satu tab browser aktif. |
| **Dukungan Bahasa** | JavaScript, TypeScript, Python, Java, C#. | Java, Python, C#, JavaScript, Ruby. | JavaScript dan TypeScript saja. |
| **Pengumpulan Bukti Uji (Reporting & Artifacts)** | **Sangat Lengkap**: Menghasilkan Playwright Trace Viewer, rekaman video eksekusi, screenshot otomatis saat gagal, dan HTML Report. | Bergantung pada framework eksternal (Allure, ExtentReports, TestNG). | Menyediakan time-travel debugger dan video recording bawaan. |

#### Justifikasi Memilih Playwright:
1. **Fitur Pengunduhan Berkas Terdekripsi:** Dua fitur utama sistem (Fitur 4 dan Fitur 5) melibatkan proses unduhan berkas biner terenkripsi yang didekripsi *on-the-fly*. Playwright adalah satu-satunya tool yang mampu menangani unduhan berkas secara mulus tanpa ketergantungan pada jendela OS.
2. **Pengujian Skenario Multi-Role (User vs Guest vs Admin):** Playwright memungkinkan pembukaan konteks browser terisolasi (*BrowserContext*) secara independen dalam satu proses eksekusi, sehingga skenario *Public Share Link* dan *Least Privilege* dapat diverifikasi secara akurat.
3. **Eksekusi Cepat & Tidak Flaky:** Mekanisme auto-wait Playwright memastikan bahwa skrip pengujian tidak gagal akibat jeda waktu pemrosesan kriptografi AES-256 di sisi server.
