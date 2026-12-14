// app/page.js - halaman beranda (alamat: /)
import KartuMenu from "@/components/KartuMenu";

export default function Beranda() {
  return (
    <div>
      <h1>Selamat Datang di Katalog Buku Jason</h1>
      <p>Aplikasi sederhana untuk mencatat buku dan kategorinya.</p>

      <div className="daftar-kartu">
        <KartuMenu judul="Buku" keterangan="Lihat, tambah, ubah, dan hapus buku." alamat="/buku" />
        <KartuMenu judul="Kategori" keterangan="Kelola kategori buku." alamat="/kategori" />
      </div>
    </div>
  );
}