import { intro, hero, tentang, kehidupan, alumni, kontak } from "@/data/fragments";

/** Landing page: hero full viewport (dengan loader pembuka), Tentang,
 *  Life at (carousel), testimoni alumni + marquee logo universitas,
 *  Contact, lalu Footer (dari layout). */
export default function HomePage() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: intro }} style={{ display: "contents" }} />
      <div dangerouslySetInnerHTML={{ __html: hero }} style={{ display: "contents" }} />
      <div dangerouslySetInnerHTML={{ __html: tentang }} style={{ display: "contents" }} />
      <div dangerouslySetInnerHTML={{ __html: kehidupan }} style={{ display: "contents" }} />
      <div dangerouslySetInnerHTML={{ __html: alumni }} style={{ display: "contents" }} />
      <div dangerouslySetInnerHTML={{ __html: kontak }} style={{ display: "contents" }} />
    </>
  );
}
