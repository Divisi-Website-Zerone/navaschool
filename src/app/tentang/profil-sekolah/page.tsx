import type { Metadata } from "next";
import { pageProfilOpen } from "@/data/fragments";

export const metadata: Metadata = { title: "Profil Sekolah — Nava Cendekia School" };

export default function ProfilSekolahPage() {
  return <div dangerouslySetInnerHTML={{ __html: pageProfilOpen }} style={{ display: "contents" }} />;
}
