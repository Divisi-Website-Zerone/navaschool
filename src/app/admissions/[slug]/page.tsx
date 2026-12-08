import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { menuGroups } from "@/data/site";
import { renderMenuPage } from "@/components/SubPage";

export function generateStaticParams() {
  return menuGroups.admissions.items.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = menuGroups.admissions.items.find((i) => i.slug === slug);
  return { title: item ? `${item.title} — Nava Cendekia School` : "Admissions — Nava Cendekia School" };
}

export default async function AdmissionsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const group = menuGroups.admissions;
  const idx = group.items.findIndex((i) => i.slug === slug);
  if (idx < 0) notFound();
  const item = group.items[idx];
  const next = group.items[(idx + 1) % group.items.length];
  const html = renderMenuPage(group.label, "admissions", item, next);
  return <div dangerouslySetInnerHTML={{ __html: html }} style={{ display: "contents" }} />;
}
