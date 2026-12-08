import { footer } from "@/data/fragments";

/** Footer anti-mainstream preview (pita kuning berjalan, stiker menu,
 *  foto polaroid, badge kembali ke atas, tulisan raksasa NAVA CENDEKIA). */
export default function Footer() {
  return <div dangerouslySetInnerHTML={{ __html: footer }} style={{ display: "contents" }} />;
}
