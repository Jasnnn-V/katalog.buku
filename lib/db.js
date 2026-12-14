// lib/db.js - koneksi ke database MySQL (dipakai oleh semua halaman)
import mysql from "mysql2/promise";

// Pool = kumpulan koneksi yang siap pakai, jadi tidak perlu membuka koneksi baru setiap query,
// globalThis.pool dipakai agar saat npm run dev, pool tidak dibuat ulang setiap berkas disimpan.
const pool = 
    globalThis.pool ??
    mysql.createPool({
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
    });

globalThis.pool = pool;

export default pool;