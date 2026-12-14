"use client";
// components/TombolHapus.js - tombol hapus dengan konfirmasi. Dipakai untuk kategori DAN buku.
import { useActionState } from "react";

export default function TombolHapus({ id, nama, aksiHapus }) {
    const [state, formAction, sedangProses] = useActionState(aksiHapus, {});

    function konfirmasi(event) {
        // confirm() menampilkan kotak OK/Cancel. Bila Cancel, pengiriman form dibatalkan.
        if (!confirm(`Yakin menghapus "${nama}"?`)) {
            event.preventDefault();
        }
    }

    return (
        <form action={formAction} onSubmit={konfirmasi} className="aksi">
            <input type="hidden" name="id" value={id} />
            <button type="submit" className="tombol tombol-merah" disabled={sedangProses}>
                {sedangProses ? "Menghapus..." : "Hapus"}
            </button>
            {state.galat && <span className="galat">{state.galat}</span>}
        </form>
    );
}