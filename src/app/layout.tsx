import "./globals.css";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SiteEffects from "@/components/SiteEffects";
import { clipSvg } from "@/data/fragments";
import { siteTitle } from "@/data/site";

export const metadata: Metadata = {
  title: siteTitle,
  description:
    "Nava Cendekia School — sekolah dari Kindergarten sampai Junior High School, tempat anak belajar dengan cara yang seru, dibimbing guru berpengalaman.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        {/* Definisi clip-path foto miring kartu Life at (dipakai semua halaman). */}
        <div dangerouslySetInnerHTML={{ __html: clipSvg }} style={{ display: "contents" }} />
        {/* .page = container bersama landing page & semua halaman lain
            (maks 1680px, padding samping var(--pad)) — sama seperti preview. */}
        <div className="page">
          <Navbar />
          {children}
          <Footer />
        </div>
        <SiteEffects />
      </body>
    </html>
  );
}
