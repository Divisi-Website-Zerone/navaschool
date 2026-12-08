/** Merender satu potongan markup verbatim dari preview (lihat src/data/fragments.ts). */
export default function RawHtml({ html }: { html: string }) {
  return <div dangerouslySetInnerHTML={{ __html: html }} style={{ display: "contents" }} />;
}
