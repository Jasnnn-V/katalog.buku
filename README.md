# Katalog Buku

Aplikasi web CRUD **Katalog Buku** menggunakan **Next.js (App Router)**, **React**, dan **MySQL (`mysql2`)**. Aplikasi ini mengelola data **Kategori** dan **Buku** dengan relasi foreign key.

## Fitur Utama

- **Beranda (`/`)**: Halaman sambutan dan kartu navigasi cepat ke menu Buku dan Kategori.
- **CRUD Kategori (`/kategori`, `/kategori/tambah`, `/kategori/[id]/ubah`)**:
  - Menampilkan daftar kategori beserta jumlah buku di tiap kategori (`LEFT JOIN` + `COUNT`).
  - Tambah dan ubah kategori dengan validasi server (wajib diisi, maksimal 50 karakter, tolak nama ganda `ER_DUP_ENTRY`).
  - Hapus kategori dengan konfirmasi (`confirm()`) serta perlindungan foreign key (`ER_ROW_IS_REFERENCED_2`) jika kategori masih dipakai buku.
- **CRUD Buku (`/buku`, `/buku/tambah`, `/buku/[id]`, `/buku/[id]/ubah`)**:
  - Menampilkan daftar buku dengan nama kategori (`JOIN`), format harga Rupiah (`Rp98.500,75`), dan jumlah **Stok**.
  - Kotak pencarian langsung di browser tanpa reload (`useState`).
  - Tambah dan ubah buku dengan combobox kategori dinamis dari MySQL, validasi multi-kolom di server (judul, penulis, tahun, harga, stok, kategori), serta mempertahankan isian & pilihan combobox saat terjadi galat.
  - Halaman detail buku (`/buku/[id]`) dan halaman `Data tidak ditemukan` (`/not-found.js`) untuk ID yang tidak tersedia.
  - Hapus buku dengan konfirmasi dan pembaruan otomatis jumlah buku di halaman kategori (`revalidatePath`).

## Teknologi

- **Next.js 16** (App Router, Server Components, Server Actions)
- **React 19** (`useState`, `useActionState`)
- **MySQL / MariaDB** (XAMPP & phpMyAdmin)
- **mysql2** (`mysql2/promise` connection pool)

## Struktur Folder

```text
katalog.buku/
├── app/
│   ├── layout.js                # Kerangka global & navbar (force-dynamic)
│   ├── page.js                  # Beranda (/)
│   ├── globals.css              # Gaya CSS global
│   ├── not-found.js             # Halaman 404 (Data tidak ditemukan)
│   ├── kategori/
│   │   ├── page.js              # Daftar kategori (/kategori)
│   │   ├── actions.js           # Server Actions kategori
│   │   ├── tambah/page.js       # Form tambah kategori
│   │   └── [id]/ubah/page.js    # Form ubah kategori
│   └── buku/
│       ├── page.js              # Daftar buku (/buku)
│       ├── actions.js           # Server Actions buku
│       ├── tambah/page.js       # Form tambah buku
│       └── [id]/
│           ├── page.js          # Detail buku (/buku/[id])
│           └── ubah/page.js     # Form ubah buku (/buku/[id]/ubah)
├── components/
│   ├── KartuMenu.js             # Kartu navigasi beranda
│   ├── TabelBuku.js             # Tabel buku + kotak pencarian client-side
│   ├── FormKategori.js          # Form tambah/ubah kategori
│   ├── FormBuku.js              # Form tambah/ubah buku + combobox kategori
│   └── TombolHapus.js           # Tombol hapus reusable dengan konfirmasi
├── lib/
│   ├── db.js                    # Pool koneksi MySQL
│   └── format.js                # Fungsi formatRupiah()
├── database.sql                 # Struktur tabel, relasi foreign key, dan data awal
├── .env.example                 # Contoh konfigurasi environment database
└── package.json
```

## Cara Menjalankan Proyek

### 1. Persiapan Database MySQL

1. Nyalakan **Apache** dan **MySQL** di XAMPP Control Panel.
2. Buka phpMyAdmin (`http://localhost/phpmyadmin`), masuk ke tab **SQL**, lalu jalankan isi berkas [`database.sql`](./database.sql) untuk membuat database `katalog_buku`, tabel `kategori`, tabel `buku` (termasuk kolom `stok` dan foreign key `fk_buku_kategori`), serta data awal.

### 2. Konfigurasi Environment

Salin `.env.example` menjadi `.env.local` lalu sesuaikan kredensial MySQL lokal:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=katalog_buku
```

### 3. Instalasi & Menjalankan Aplikasi

```bash
npm install

# Mode pengembangan
npm run dev

# Atau mode produksi
npm run build
npm start
```

Buka `http://localhost:3000` di browser.
