"use client";
// components/TabelBuku.js - tabel buku + kotak pencarian (berjalan di browser)
import { useState } from "react";
import Link from "next/link";
import { formatRupiah } from "@/lib/format";
import TombolHapus from "@/components/TombolHapus";
import { hapusBuku } from "@/app/buku/actions";

export default function TabelBuku({ daftarBuku }) {
    const [kata, setKata] = useState("");

    // hasil tidak perlu disimpan di state: cukup dihitung ulang dari daftarBuku dan kata
    const q = kata.trim().toLowerCase();
    const hasil = daftarBuku.filter(
        (buku) =>
            buku.judul.toLowerCase().includes(q) ||
            buku.penulis.toLowerCase().includes(q) ||
            buku.nama_kategori.toLowerCase().includes(q) ||
            String(buku.tahun).includes(q)
    );


    return (
        <div>
            <input
                className="cari"
                placeholder="Cari judul, penulis, atau kategori..."
                value={kata}
                onChange={(e) => setKata(e.target.value)}
            />

            <table>
                <thead>
                    <tr>
                        <th>Judul</th>
                        <th>Penulis</th>
                        <th>Tahun</th>
                        <th className="angka">Harga</th>
                        <th className="angka">Stok</th>
                        <th>Kategori</th>
                        <th>Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    {hasil.map((buku) => (
                        <tr key={buku.id}>
                            <td>
                                <Link href={`/buku/${buku.id}`}>{buku.judul}</Link>
                            </td>
                            <td>{buku.penulis}</td>
                            <td>{buku.tahun}</td>
                            <td className="angka">{formatRupiah(buku.harga)}</td>
                            <td className="angka">{buku.stok}</td>
                            <td>{buku.nama_kategori}</td>
                            <td>
                                <div className="aksi">
                                    <Link href={`/buku/${buku.id}/ubah`} className="tombol tombol-abu">
                                        Ubah
                                    </Link>
                                    <TombolHapus id={buku.id} nama={buku.judul} aksiHapus={hapusBuku} />
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            
            {hasil.length === 0 && <p>Buku tidak ditemukan.</p>}
        </div>
    );
}