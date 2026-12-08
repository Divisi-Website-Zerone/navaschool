import type { Metadata } from "next";
import { pageVisiOpen } from "@/data/fragments";

export const metadata: Metadata = { title: "Visi Misi — Nava Cendekia School" };

export default function VisiMisiPage() {
  return <div dangerouslySetInnerHTML={{ __html: pageVisiOpen }} style={{ display: "contents" }} />;
}
