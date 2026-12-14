// app/kategori/page.js - daftar kategori (READ), dibaca dari MySQL
// app/kategori/page.js - daftar kategori (READ) + tombol ubah dan Hapus
import db from "@/lib/db";
import Link from "next/link";
import TombolHapus from "@/components/TombolHapus";
import { hapusKategori } from "./actions";

export default async function HalamanKategori() {
    // LEFT JOIN + COUNT: hitung jumlah buku di setiap kategori (kategori tanpa buku tetap tampil)
    const [daftarKategori] = await db.query(`
        SELECT kategori.id, kategori.nama, COUNT(buku.id) AS jumlah_buku
        FROM kategori
        LEFT JOIN buku ON buku.kategori_id = kategori.id
        GROUP BY kategori.id, kategori.nama
        ORDER BY kategori.nama
    `);

     return (
        <div>
            <div className="atas-tabel">
                <h1>Daftar Kategori</h1>
                <Link href="/kategori/tambah" className="tombol">+ Tambah Kategori</Link>
            </div>

            <table>
                <thead>
                    <tr>
                        <th>No</th>
                        <th>Nama Kategori</th>
                        <th className="angka">Jumlah Buku</th>
                        <th>Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    {daftarKategori.map((kategori, urutan) => (
                        <tr key={kategori.id}>
                            <td>{urutan + 1}</td>
                            <td>{kategori.nama}</td>
                            <td className="angka">{kategori.jumlah_buku}</td>
                            <td>
                                <div className="aksi">
                                    <Link href={`/kategori/${kategori.id}/ubah`} className="tombol tombol-abu">Ubah</Link>
                                    <TombolHapus id={kategori.id} nama={kategori.nama} aksiHapus={hapusKategori} />
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}