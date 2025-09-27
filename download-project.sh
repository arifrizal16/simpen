#!/bin/bash

# Script untuk menyiapkan proyek SIMPEN untuk download
# Ini akan membuat arsip zip dari seluruh proyek

echo "🚀 Menyiapkan proyek SIMPEN untuk download..."

# Nama file arsip
ARCHIVE_NAME="simpen-system"
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
FULL_ARCHIVE_NAME="${ARCHIVE_NAME}_${TIMESTAMP}"

# Buat direktori sementara untuk packaging
TEMP_DIR="/tmp/simpen-export"
rm -rf $TEMP_DIR
mkdir -p $TEMP_DIR

# Salin file-file proyek (kecuali yang tidak perlu)
echo "📁 Menyalin file-file proyek..."
cp -r . $TEMP_DIR/ 2>/dev/null

# Hapus file yang tidak perlu untuk distribusi
echo "🧹 Membersihkan file yang tidak perlu..."
cd $TEMP_DIR
rm -rf .git node_modules .next *.log db/*.db
rm -f .DS_Store Thumbs.db

# Buat file README khusus untuk download
cat > README_INSTALL.md << 'EOF'
# SIMPEN - Sistem Informasi Pengajuan Penawaran

## 📋 Deskripsi
SIMPEN adalah sistem informasi untuk mengelola penawaran harga, purchase order (PO), dan surat pesanan dengan antarmuka yang modern dan responsif.

## 🚀 Instalasi & Menjalankan

### Prasyarat
- Node.js (versi 18 atau lebih tinggi)
- npm atau yarn

### Langkah-langkah Instalasi

1. **Ekstrak file arsip**
   ```bash
   # Jika Anda mendapatkan file .zip
   unzip simpen-system_*.zip
   cd simpen-system
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup database**
   ```bash
   # Push schema Prisma ke database
   npm run db:push
   
   # Jalankan seed data (opsional)
   npm run db:seed
   ```

4. **Setup environment**
   ```bash
   # Salin file environment template
   cp .env.example .env.local
   
   # Edit .env.local sesuai kebutuhan
   # Generate secret key baru dengan:
   node generate-secret.js
   ```

5. **Jalankan aplikasi**
   ```bash
   # Mode development
   npm run dev
   
   # Akses di http://localhost:3000
   ```

### 🔐 Login

#### Login Normal (memerlukan database)
- **Admin**: `admin@example.com` / `admin123`
- **User**: `user@example.com` / `admin123`

#### Login Sederhana (tanpa database)
- Gunakan URL: `http://localhost:3000/simple-login`
- **Admin**: `admin@example.com` / `admin123`
- **User**: `user@example.com` / `admin123`

### 🧪 Testing

1. **Cek environment**: `http://localhost:3000/env-check`
2. **Test API**: `http://localhost:3000/api/health`

## 📁 Struktur Proyek

```
src/
├── app/                 # Next.js App Router
│   ├── api/            # API routes
│   ├── login/          # Halaman login
│   ├── simple-login/   # Login sederhana
│   ├── env-check/      # Cek environment
│   └── ...
├── components/          # React components
├── lib/                # Utility libraries
└── ...
```

## 🔧 Fitur

- ✅ Manajemen Penawaran Harga
- ✅ Manajemen Purchase Order (PO)
- ✅ Manajemen Surat Pesanan
- ✅ Sistem Login (NextAuth + Simple Login)
- ✅ Responsive Design
- ✅ Dark/Light Theme
- ✅ Real-time Updates (WebSocket)

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, React, TypeScript
- **Backend**: Next.js API Routes
- **Database**: SQLite dengan Prisma ORM
- **Styling**: Tailwind CSS + shadcn/ui
- **Authentication**: NextAuth.js
- **State Management**: Zustand

## 📝 Catatan

- Sistem ini menggunakan SQLite untuk database (file-based)
- Untuk production, disarankan menggunakan PostgreSQL atau MySQL
- Login sederhana bisa digunakan sebagai alternatif jika ada masalah dengan database

## 🤝 Support

Jika ada masalah atau pertanyaan, silakan cek:
- Halaman env-check untuk debugging
- Console browser untuk error detail
- Log server di terminal

---

Generated on: $(date)
EOF

# Buat file .env.example jika belum ada
if [ ! -f .env.example ]; then
    cat > .env.example << 'EOF'
# Database
DATABASE_URL="file:./dev.db"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"

# Generate new secret with: node generate-secret.js
EOF
fi

# Kembali ke direktori awal
cd - > /dev/null

# Buat arsip zip
echo "📦 Membuat arsip zip..."
zip -r "${FULL_ARCHIVE_NAME}.zip" $TEMP_DIR/ -x "*/node_modules/*" "*/.git/*" "*/.next/*" "*/db/*.db" "*/.DS_Store" "*/Thumbs.db" "*/.log"

# Bersihkan
rm -rf $TEMP_DIR

echo "✅ Selesai!"
echo "📁 File arsip: ${FULL_ARCHIVE_NAME}.zip"
echo "📏 Ukuran: $(du -h ${FULL_ARCHIVE_NAME}.zip | cut -f1)"
echo ""
echo "🚀 Untuk menjalankan di laptop:"
echo "1. Download file ${FULL_ARCHIVE_NAME}.zip"
echo "2. Ekstrak dan ikuti instruksi di README_INSTALL.md"
echo "3. Jalankan: npm install && npm run dev"