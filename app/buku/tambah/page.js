// app/buku/tambah/page.js - form tambah buku (CREATE). Alamat: /buku/tambah
import db from "@/lib/db";
import FormBuku from "@/components/FormBuku";

export default async function HalamanTambahBuku() {
    // isi combobox: semua kategori dari database
    const [daftarKategori] = await db.query("SELECT id, nama FROM kategori ORDER BY nama");

    return (
        <div>
            <h1>Tambah Buku</h1>
            <FormBuku daftarKategori={daftarKategori} />
        </div>
    );
}