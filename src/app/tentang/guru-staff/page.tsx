import type { Metadata } from "next";
import { pageGuruOpen } from "@/data/fragments";

export const metadata: Metadata = { title: "Guru & Staff — Nava Cendekia School" };

export default function GuruStaffPage() {
  return <div dangerouslySetInnerHTML={{ __html: pageGuruOpen }} style={{ display: "contents" }} />;
}
