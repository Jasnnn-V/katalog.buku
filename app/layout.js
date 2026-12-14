// app/layout.js - kerangka yang sama untuk semua halaman
import Link from "next/link";
import "./globals.css";

// Halaman selalu dibuat ulang setiap dibuka, agar data dari MySQL selalu terbaru.
export const dynamic = "force-dynamic";

export const metadata = {
  title: "Katalog Buku",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        <nav className="menu">
          <Link href="/" className="logo">Katalog Buku</Link>
          <Link href="/buku">Buku</Link>
          <Link href="/kategori">Kategori</Link>
        </nav>
        <main className="isi">{children}</main>
      </body>
    </html>
  );
}