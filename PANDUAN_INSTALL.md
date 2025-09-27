# 🚀 PANDUAN DOWNLOAD & INSTALASI SIMPEN DI LAPTOP

## 📋 Overview

SIMPEN (Sistem Informasi Pengajuan Penawaran) sudah siap untuk Anda download dan jalankan di laptop Anda. Sistem ini adalah aplikasi web berbasis Next.js untuk mengelola penawaran harga, purchase order, dan surat pesanan.

## 📥 Cara Download

### Opsi 1: Download File Arsip
File arsip sudah siap: `simpen-system_20250926_094729.tar.gz` (180KB)

### Opsi 2: Copy Manual
Jika Anda ingin copy file satu per satu, pastikan untuk mengambil:
- Semua file di `src/`
- `package.json`
- `prisma/schema.prisma`
- `next.config.ts`
- `tailwind.config.ts`
- `tsconfig.json`
- File konfigurasi lainnya

## 🔧 Persyaratan Sistem

Sebelum instalasi, pastikan laptop Anda memiliki:
- **Node.js** versi 18 atau lebih tinggi
- **npm** atau **yarn** (biasanya sudah termasuk dengan Node.js)
- **Terminal** atau **Command Prompt** (Windows/Linux/Mac)

### Cek Versi Node.js
```bash
node --version
# Harus menampilkan v18.0.0 atau lebih tinggi
```

## 📦 Langkah-langkah Instalasi

### 1. Ekstrak File Arsip

```bash
# Untuk Linux/Mac
tar -xzf simpen-system_*.tar.gz

# Untuk Windows (dengan PowerShell)
Expand-Archive -Path "simpen-system_*.tar.gz" -DestinationPath "."
```

### 2. Masuk ke Direktori Proyek
```bash
cd simpen-system
```

### 3. Install Dependencies
```bash
npm install
```
Tunggu hingga proses selesai (biasanya 1-3 menit tergantung koneksi internet)

### 4. Setup Database
```bash
# Push schema Prisma ke database SQLite
npm run db:push
```

### 5. Setup Environment
```bash
# Salin file environment template
cp .env.example .env.local

# Generate secret key baru
node generate-secret.js
```
Salin output dari `generate-secret.js` dan paste ke `NEXTAUTH_SECRET` di file `.env.local`

### 6. Jalankan Aplikasi
```bash
# Mode development
npm run dev
```

Aplikasi akan berjalan di: **http://localhost:3000**

## 🔐 Cara Login

### Login Normal (Dengan Database)
Gunakan jika database sudah berhasil di-setup:
- **Admin**: `admin@example.com` / `admin123`
- **User**: `user@example.com` / `admin123`

### Login Sederhana (Tanpa Database)
Gunakan jika ada masalah dengan database:
1. Akses: **http://localhost:3000/simple-login**
2. Gunakan kredensial yang sama:
   - **Admin**: `admin@example.com` / `admin123`
   - **User**: `user@example.com` / `admin123`

## 🧪 Testing & Troubleshooting

### 1. Cek Environment
Akses: **http://localhost:3000/env-check**
Halaman ini akan menampilkan:
- Status environment variables
- Koneksi database
- Status API

### 2. Test API Health
Akses: **http://localhost:3000/api/health**
Harus menampilkan status "OK"

### 3. Common Issues & Solutions

#### Masalah: "Module not found"
```bash
# Solusi: Install ulang dependencies
rm -rf node_modules package-lock.json
npm install
```

#### Masalah: Database error
```bash
# Solusi: Reset database
npm run db:push
```

#### Masalah: Port 3000 sudah digunakan
```bash
# Cari proses yang menggunakan port 3000
lsof -i :3000

# Kill proses (ganti PID dengan nomor proses)
kill -9 PID

# Atau jalankan di port lain
npm run dev -- --port 3001
```

#### Masalah: NEXTAUTH_SECRET error
```bash
# Generate secret baru
node generate-secret.js

# Update .env.local dengan secret baru
```

## 📱 Fitur-fitur Sistem

Setelah berhasil login, Anda bisa menggunakan:

### 1. Dashboard
- Overview penawaran, PO, dan surat pesanan
- Statistik dasar

### 2. Manajemen Penawaran Harga
- Tambah penawaran baru
- Edit penawaran existing
- Hapus penawaran
- Filter dan search

### 3. Manajemen Purchase Order (PO)
- Buat PO dari penawaran
- Track status PO
- Generate nomor PO otomatis

### 4. Manajemen Surat Pesanan
- Buat surat pesanan dari PO
- Cetak surat pesanan
- Arsip surat pesanan

### 5. Fitur Tambahan
- Dark/Light theme toggle
- Responsive design (mobile friendly)
- Real-time updates
- Export data

## 🛠️ Development

### Menjalankan di Mode Production
```bash
# Build aplikasi
npm run build

# Jalankan di mode production
npm start
```

### Menambah Fitur Baru
```bash
# Linting code
npm run lint

# Type checking
npm run type-check
```

## 📁 Struktur Folder

```
simpen-system/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/               # API routes
│   │   ├── login/             # Halaman login
│   │   ├── simple-login/      # Login sederhana
│   │   ├── env-check/         # Cek environment
│   │   ├── penawaran/         # Manajemen penawaran
│   │   ├── po/                # Manajemen PO
│   │   └── surat-pesanan/     # Manajemen surat pesanan
│   ├── components/            # React components
│   │   └── ui/                # shadcn/ui components
│   └── lib/                   # Utility libraries
├── prisma/                    # Database schema
├── public/                    # Static assets
└── package.json              # Dependencies & scripts
```

## 🔧 Konfigurasi Lanjutan

### Mengganti Database
Jika ingin menggunakan PostgreSQL/MySQL:

1. Install driver:
```bash
npm install pg # untuk PostgreSQL
# atau
npm install mysql2 # untuk MySQL
```

2. Update `DATABASE_URL` di `.env.local`:
```
# PostgreSQL
DATABASE_URL="postgresql://username:password@localhost:5432/simpen"

# MySQL
DATABASE_URL="mysql://username:password@localhost:3306/simpen"
```

3. Update `prisma/schema.prisma`:
```prisma
datasource db {
  provider = "postgresql" # atau "mysql"
  url      = env("DATABASE_URL")
}
```

4. Push schema:
```bash
npx prisma db push
```

### Custom Domain
Update `NEXTAUTH_URL` di `.env.local`:
```
NEXTAUTH_URL="http://your-custom-domain:3000"
```

## 🆘 Bantuan & Support

### Jika Menemukan Masalah:
1. Cek console browser (F12) untuk error detail
2. Cek terminal output untuk server error
3. Akses halaman `/env-check` untuk diagnostic
4. Coba login sederhana dulu (`/simple-login`)

### Kontak & Documentation:
- System logs: Cek terminal saat menjalankan `npm run dev`
- Browser console: Tekan F12 di browser
- Environment check: `http://localhost:3000/env-check`

---

## 🎉 Selamat Menggunakan!

Sistem SIMPEN siap digunakan di laptop Anda. Jika ada pertanyaan atau masalah, jangan ragu untuk mengecek halaman env-check atau console browser untuk informasi debugging.

**Happy Coding!** 🚀