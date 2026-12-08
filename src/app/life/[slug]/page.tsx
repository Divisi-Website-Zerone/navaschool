import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { lifePrograms } from "@/data/site";
import { renderLifeDetail } from "@/components/SubPage";

export function generateStaticParams() {
  return lifePrograms.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const program = lifePrograms.find((p) => p.slug === slug);
  return { title: program ? `${program.title} — Nava Cendekia School` : "Life at Nava Cendekia School" };
}

export default async function LifeDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const idx = lifePrograms.findIndex((p) => p.slug === slug);
  if (idx < 0) notFound();
  const program = lifePrograms[idx];
  const next = lifePrograms[(idx + 1) % lifePrograms.length];
  const html = renderLifeDetail(program, next);
  return <div dangerouslySetInnerHTML={{ __html: html }} style={{ display: "contents" }} />;
}
