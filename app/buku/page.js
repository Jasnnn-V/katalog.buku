// app/buku/page.js - daftar buku (READ). Server Component: membaca MySQL di server.
import Link from "next/link";
import db from "@/lib/db";
import TabelBuku from "@/components/TabelBuku";

export default async function HalamanBuku() {
    // JOIN: ambil nama kategori dari tabel kategori berdasarkan kategori_id
    const [daftarBuku] = await db.query(`
        SELECT buku.id, buku.judul, buku.penulis, buku.tahun, buku.harga, buku.stok, kategori.nama AS nama_kategori 
        FROM buku
        JOIN kategori ON kategori.id = buku.kategori_id
        ORDER BY buku.judul
    `)

    return (
        <div>
            <div className="atas-tabel">
                <h1>Daftar Buku</h1>
                <Link href="/buku/tambah" className="tombol">
                 + Tambah Buku
                </Link>
            </div>
                <TabelBuku daftarBuku={daftarBuku} />
        </div>
    );
}