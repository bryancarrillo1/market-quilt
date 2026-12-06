import type { Metadata } from "next";
import { ShortlistClient } from "@/components/ShortlistClient";
import { getPublishedCompanies } from "@/data/catalog";

export const metadata: Metadata = { title: "Shortlist" };

export default function ShortlistPage() {
  const companies = getPublishedCompanies().map(({ ticker, name }) => ({ ticker, name }));
  return <ShortlistClient companies={companies} />;
}
