import type { Metadata } from "next";
import { pageSejarahOpen } from "@/data/fragments";

export const metadata: Metadata = { title: "Sejarah — Nava Cendekia School" };

export default function SejarahPage() {
  return <div dangerouslySetInnerHTML={{ __html: pageSejarahOpen }} style={{ display: "contents" }} />;
}
