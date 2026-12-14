// app/kategori/[id]/ubah/page.js - form ubah kategori (UPDATE). Alamat: /kategori/3/ubah
import { notFound } from "next/navigation";
import db from "@/lib/db";
import FormKategori from "@/components/FormKategori";

export default async function HalamanUbahKategori({ params }) {
    const { id } = await params;

    const [hasil] = await db.query("SELECT * FROM kategori WHERE id = ?", [id]);
    const kategori = hasil[0];
    if (!kategori) notFound();

    return (
        <div>
            <h1>Ubah Kategori</h1>
            <FormKategori kategori={kategori} />
        </div>
    );
}