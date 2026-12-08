import type { Metadata } from "next";
import { pageContactOpen } from "@/data/fragments";

export const metadata: Metadata = { title: "Contact — Nava Cendekia School" };

/** Halaman Contact: kontak umum saja (telepon, WhatsApp, email, alamat,
 *  jam operasional, maps) — TANPA fax. Info kunjungan/SPMB ada di Admissions. */
export default function ContactPage() {
  return <div dangerouslySetInnerHTML={{ __html: pageContactOpen }} style={{ display: "contents" }} />;
}
