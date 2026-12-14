"use server";
// app/buku/actions.js — Server Actions untuk MENGUBAH data buku
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import db from "@/lib/db";

// Dipakai form tambah DAN form ubah buku
export async function simpanBuku(stateSebelumnya, formData) {
    const kunci = (stateSebelumnya?.kunci ?? 0) + 1;

    // 1. Ambil isian form. Semua isian form selalu berupa TEKS.
    const nilai = {
        id: formData.get("id") ?? "",
        judul: (formData.get("judul") ?? "").trim(),
        penulis: (formData.get("penulis") ?? "").trim(),
        tahun: (formData.get("tahun") ?? "").trim(), // contoh: "2005"
        harga: (formData.get("harga") ?? "").trim(), // contoh: "85000.50"
        stok: (formData.get("stok") ?? "").trim(), // Tugas 4
        kategori_id: formData.get("kategori_id") ?? "", // id kategori yang dipilih, contoh: "1"
    };

    // 2. Periksa setiap kolom. Semua pesan galat dikumpulkan dalam satu objek.
    const galat = {};

    if (nilai.judul === "") galat.judul = "Judul wajib diisi.";
    else if (nilai.judul.length > 150) galat.judul = "Judul maksimal 150 karakter.";

    if (nilai.penulis === "") galat.penulis = "Penulis wajib diisi.";
    else if (nilai.penulis.length > 100) galat.penulis = "Penulis maksimal 100 karakter.";

    const tahun = Number(nilai.tahun); // teks -> angka
    const tahunIni = new Date().getFullYear();
    if (nilai.tahun === "" || !Number.isInteger(tahun) || tahun < 1000 || tahun > tahunIni) {
        galat.tahun = `Tahun harus bilangan bulat antara 1000 dan ${tahunIni}.`;
    }

    const harga = Number(nilai.harga.replace(",", "."));
    if (nilai.harga === "" || Number.isNaN(harga) || harga < 0 || harga >= 100000000) {
        galat.harga = "Harga harus angka 0 sampai 99.999.999,99.";
    }

    const stok = Number(nilai.stok);
    if (nilai.stok === "" || !Number.isInteger(stok) || stok < 0) {
        galat.stok = "Stok harus bilangan bulat 0 atau lebih.";
    }

    if (nilai.kategori_id === "") galat.kategori_id = "Kategori wajib dipilih.";

    // Object.keys(galat) = daftar nama kolom yang salah. Bila ada, kembali ke form.
    if (Object.keys(galat).length > 0) {
        return { galat, nilai, kunci };
    }

    // 3. Simpan ke database
    const data = [nilai.judul, nilai.penulis, tahun, harga, stok, nilai.kategori_id];
    try {
        if (nilai.id) {
            await db.query(
                "UPDATE buku SET judul = ?, penulis = ?, tahun = ?, harga = ?, stok = ?, kategori_id = ? WHERE id = ?",
                [...data, nilai.id]
            );
        } else {
            await db.query(
                "INSERT INTO buku (judul, penulis, tahun, harga, stok, kategori_id) VALUES (?, ?, ?, ?, ?, ?)",
                data
            );
        }
    } catch (error) {
        // Kategori yang dipilih sudah dihapus orang lain saat form masih terbuka
        if (error.code === "ER_NO_REFERENCED_ROW_2") {
            return { galat: { kategori_id: "Kategori tidak ditemukan. Muat ulang halaman." }, nilai, kunci };
        }
        throw error;
    }

    // 4. Perbarui halaman yang menampilkan buku, lalu kembali ke daftar
    revalidatePath("/buku");
    if (nilai.id) revalidatePath(`/buku/${nilai.id}`);
    revalidatePath("/kategori"); // jumlah buku per kategori ikut berubah
    redirect("/buku");
}

export async function hapusBuku(stateSebelumnya, formData) {
    const id = formData.get("id");
    await db.query("DELETE FROM buku WHERE id = ?", [id]);

    revalidatePath("/buku");
    revalidatePath("/kategori");
    return { galat: "" };
}
