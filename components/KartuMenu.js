// Components/KartuMenu.js - satu kartu menu di beranda
import Link from "next/link";

export default function KartuMenu({ judul, keterangan, alamat }) {
    return (
        <Link href={alamat} className="kartu">
            <h2>{judul}</h2>
            <p>{keterangan}</p>
        </Link>
    );
}