# SaaS Hosting & VPN Platform

Platform SaaS modern untuk menjual layanan VPN, Web Hosting, VPS, dan layanan hosting lainnya. Dibangun dengan **Laravel** (Backend/API) dan **React** (Frontend Dashboard) untuk performa tinggi dan pengalaman pengguna yang luar biasa.

## 🚀 Fitur Utama

- **Dashboard Modern**: Antarmuka pengguna yang bersih, responsif, dan intuitif menggunakan React.
- **Manajemen Layanan**:
  - Penjualan & Manajemen VPN
  - Web Hosting (Shared, Cloud, WordPress)
  - Virtual Private Server (VPS)
  - Domain Registration
- **Sistem Billing Terintegrasi**: Invoice otomatis, pembayaran gateway, dan manajemen langganan.
- **Client Area**: Pengguna dapat mengelola layanan, melihat penggunaan resource, dan membuka tiket support.
- **Admin Panel**: Manajemen pengguna, layanan, produk, dan konfigurasi server.
- **API Ready**: Arsitektur API-first untuk integrasi mudah dengan sistem provisioning pihak ketiga.
- **Keamanan**: Proteksi CSRF, XSS, enkripsi data, dan autentikasi dua faktor (2FA).

## 🛠️ Tech Stack

### Backend
- **Framework**: Laravel 10/11
- **Database**: MySQL / PostgreSQL
- **Cache**: Redis
- **Queue**: Laravel Horizon (Redis driver)
- **Authentication**: Laravel Sanctum / Jetstream

### Frontend
- **Library**: React 18+
- **Build Tool**: Vite
- **Styling**: Tailwind CSS (untuk desain modern dan custom)
- **State Management**: React Context / Zustand
- **HTTP Client**: Axios
- **Icons**: Lucide React / Heroicons

### Infrastruktur & DevOps
- **Server**: Nginx / Apache
- **Containerization**: Docker & Docker Compose (opsional)
- **CI/CD**: GitHub Actions / GitLab CI

## 📋 Prasyarat

Pastikan Anda telah menginstal perangkat lunak berikut di mesin pengembangan Anda:

- **PHP** >= 8.2
- **Composer**
- **Node.js** >= 18.x & **NPM** / **Yarn**
- **MySQL** atau **PostgreSQL**
- **Redis** (opsional, direkomendasikan untuk cache & queue)
- **Git**

## ⚙️ Instalasi

Ikuti langkah-langkah berikut untuk menjalankan proyek ini di lingkungan lokal Anda.

### 1. Clone Repositori

```bash
git clone <url-repositori-anda>
cd workspace
```

### 2. Setup Backend (Laravel)

Masuk ke direktori backend (asumsi struktur folder `backend` atau root jika monorepo):

```bash
# Install dependensi PHP
composer install

# Salin file environment
cp .env.example .env

# Generate key aplikasi
php artisan key:generate

# Konfigurasi database di file .env
# DB_DATABASE=saas_platform
# DB_USERNAME=root
# DB_PASSWORD=rahasia

# Jalankan migrasi database
php artisan migrate --seed

# (Opsional) Link storage untuk aset publik
php artisan storage:link
```

### 3. Setup Frontend (React)

Masuk ke direktori frontend:

```bash
cd frontend

# Install dependensi Node
npm install

# Salin file environment frontend (jika ada)
cp .env.example .env

# Jalankan development server
npm run dev
```

### 4. Menjalankan Aplikasi

Anda perlu menjalankan dua terminal terpisah:

**Terminal 1 (Backend Laravel):**
```bash
php artisan serve
# Aplikasi akan berjalan di http://localhost:8000
```

**Terminal 2 (Frontend React):**
```bash
cd frontend
npm run dev
# Vite akan berjalan di http://localhost:5173
```

> **Catatan**: Pastikan konfigurasi `VITE_API_BASE_URL` di file `.env` frontend mengarah ke URL backend Laravel Anda (misalnya `http://localhost:8000/api`).

## 🐳 Menggunakan Docker (Opsional)

Jika Anda lebih suka menggunakan Docker, kami menyediakan konfigurasi `docker-compose.yml`.

```bash
docker-compose up -d
```

Ini akan menjalankan container untuk:
- App (PHP/Laravel)
- Database (MySQL)
- Frontend (Node/Vite)
- Redis

## 🏗️ Struktur Direktori

```
/workspace
├── backend/            # Kode sumber Laravel
│   ├── app/
│   ├── config/
│   ├── database/
│   ├── routes/
│   └── ...
├── frontend/           # Kode sumber React
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── ...
│   ├── public/
│   └── package.json
└── README.md
```

## 🔐 Keamanan

- Gunakan **HTTPS** di lingkungan produksi.
- Jangan pernah meng-commit file `.env` yang berisi kredensial sensitif.
- Rutin update dependensi (`composer update`, `npm update`).
- Aktifkan **2FA** untuk akun admin dan pengguna.

## 🤝 Kontribusi

Kami sangat terbuka untuk kontribusi! Silakan ikuti langkah berikut:

1. Fork repositori ini.
2. Buat branch fitur baru (`git checkout -b fitur/fitur-keren`).
3. Commit perubahan Anda (`git commit -m 'Menambahkan fitur keren'`).
4. Push ke branch (`git push origin fitur/fitur-keren`).
5. Buka Pull Request.

## 📄 Lisensi

Proyek ini dilisensikan di bawah [MIT License](LICENSE).

## 📞 Dukungan

Jika Anda menemukan bug atau memiliki pertanyaan, silakan buka **Issue** di repositori ini atau hubungi tim dukungan kami.

---

Dibuat dengan ❤️ menggunakan Laravel & React.
