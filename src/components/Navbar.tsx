import { staticHeader, floatingHeader } from "@/data/fragments";

/** Dua navbar preview, dipakai ulang di semua halaman:
 *  navbar biasa (transparan, menyatu dengan hero) + navbar floating (pill
 *  putih yang meluncur turun saat digulir). Dropdown mega-menu di tengah
 *  viewport, perilaku klik/hover-nya diatur SiteEffects. */
export default function Navbar() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: staticHeader }} style={{ display: "contents" }} />
      <div dangerouslySetInnerHTML={{ __html: floatingHeader }} style={{ display: "contents" }} />
    </>
  );
}
