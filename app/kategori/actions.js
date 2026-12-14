"use server";
// app/kategori/actions.js - Server Actions: fungsi yang MENGUBAH data kategori.
// Semua fungsi di berkas ini berjalan di server, walaupun dipanggil dari form di browser.
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import db from "@/lib/db";

//Dipakai form tambah DAN form ubah. Bedanya: saat ubah, form mengirim id.
export async function simpanKategori(stateSebelumnya, formData) {
    const id = formData.get("id") ?? ""; // "" saat tambah, "3" saat ubah kategori id 3
    const nama = (formData.get("nama") ?? "").trim(); // trim() membuang spasi di awal dan terakhir

    // 1. periksa isian. bila salah, kembalikan pesan galat (form akan menampilkan).
    if (nama === "") {
        return { galat: "Nama kategori wajib diisi.", nama };
    }
    if (nama.length > 50) {
        return { galat: "Nama kategori maksimal 50 karakter.", nama };
    }

    // 2. Simpan ke database. tanda ? diisi nilai dari array secara aman.
    try {
        if (id) {
            await db.query("UPDATE kategori SET nama = ? WHERE id = ?", [nama, id]);
        } else {
            await db.query("INSERT INTO kategori (nama) VALUES (?)", [nama]);
        }
    } catch (error) {
        // Kolom nama diberi UNIQUE, jadi MySQL menolak nama yang sudah ada
        if (error.code === "ER_DUP_ENTRY") {
            return { galat: `Kategori "${nama}" sudah ada.`, nama };
        }
        throw error; // galat lain: tampilkan apa adanya
    }

    // 3. Perbarui halaman daftar, lalu pindah ke sana
    revalidatePath("/kategori");
    revalidatePath("/buku");
    revalidatePath("/buku/tambah");
    redirect("/kategori");
}

export async function hapusKategori(stateSebelumnya, formData) {
    const id = formData.get("id");

    try {
        await db.query("DELETE FROM kategori WHERE id = ?", [id]);
    } catch (error) {
        // Foreign key menolak menghapus kategori yang masih di pakai buku
        if (error.code === "ER_ROW_IS_REFERENCED_2") {
            return { galat: "Masih dipakai buku, tidak bisa dihapus." };
        }
        throw error;
    }

    revalidatePath("/kategori");
    revalidatePath("/buku");
    revalidatePath("/buku/tambah");
    return { galat: "" };
}