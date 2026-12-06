import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DiscoveryModule } from "@/components/demo/DiscoveryModule";
import { getSummaries, getThemeCoverage } from "@/data/catalog";
import { DEMO_BASE, demoIdeaHref } from "@/data/demo";
import { getTheme, themes } from "@/data/themes";

export function generateStaticParams() {
  return themes.map((t) => ({ theme: t.id }));
}

export async function generateMetadata({ params }: PageProps<"/demo/brokerage/ideas/[theme]">): Promise<Metadata> {
  const { theme } = await params;
  return { title: getTheme(theme)?.label ?? "Idea not found" };
}

export default async function DemoIdeaPage({ params }: PageProps<"/demo/brokerage/ideas/[theme]">) {
  const { theme: id } = await params;
  const coverage = getThemeCoverage(getSummaries());
  const current = coverage.find((c) => c.theme.id === id);
  if (!current) notFound();
  const others = coverage.filter((c) => c.theme.id !== id);

  return (
    <>
      <p className="back-link">
        <Link href={DEMO_BASE}>
          <span aria-hidden="true">← </span>Back to Discover
        </Link>
      </p>
      <h1 className="visually-hidden">{current.theme.name}</h1>
      <DiscoveryModule coverage={current} />
      {others.length > 0 && (
        <p className="demo-more__inline">
          Another idea:{" "}
          {others.map(({ theme }) => (
            <Link key={theme.id} href={demoIdeaHref(theme.id)}>
              {theme.name}
            </Link>
          ))}
        </p>
      )}
    </>
  );
}
