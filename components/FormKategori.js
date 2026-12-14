"use client";
// components/FormKategori.js - form tambah/ubah kategori (berjalan d browser)
import { useActionState } from "react";
import Link from "next/link";
import { simpanKategori } from "@/app/kategori/actions";

// kategori kosong (undefined) = form tambah; kategori berisi = form ubah
export default function FormKategori({ kategori }) {
    /// state = nilai yang dikembalikan simpanKategori, misalnya { galat: "...", nama: "..." }
    // formAction = fungsi yang dipasang di <form action={...}>
    // sedangProses = true selama data dikirim ke server
    const [state, formAction, sedangProses] = useActionState(simpanKategori, {});

    return (
        <form action={formAction} className="form" noValidate>
            {/* id disembunyikan; hanya terisi saat ubah */}
            <input type="hidden" name="id" defaultValue={kategori?.id ?? ""} />

            <label htmlFor="nama">Nama Kategori</label>
            <input id="nama" name="nama" defaultValue={state.nama ?? kategori?.nama ?? ""} />
            {state.galat && <p className="galat">{state.galat}</p>}

            <div className="tombol-form">
                <button type="submit" className="tombol" disabled={sedangProses}>
                    {sedangProses ? "Menyimpan..." : "Simpan"}
                </button>
                <Link href="/kategori" className="tombol tombol-abu">Batal</Link>
            </div>
        </form>
    );
}