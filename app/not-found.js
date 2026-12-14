// app/not-found.js - tampil bila halaman atau data tidak ditemukan
import Link from "next/link";

export default function TidakDitemukan() {
    return (
        <div>
            <h1>Data tidak ditemukan</h1>
            <p>Halaman atau data yang Anda cari tidak ada.</p>
            <Link href="/">Kembali ke beranda</Link>
        </div>
    );
}