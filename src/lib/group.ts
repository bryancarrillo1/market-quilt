import type { CompanySummary, Sector } from "@/data/types";

export interface SectorGroup {
  sector: Sector;
  companies: CompanySummary[];
}

/** Groups companies by sector, in the order sectors are given, A–Z within each. Empty sectors are dropped. */
export function groupBySector(companies: readonly CompanySummary[], sectors: readonly Sector[]): SectorGroup[] {
  return sectors
    .map((sector) => ({
      sector,
      companies: companies
        .filter((c) => c.sector === sector.id)
        .sort((a, b) => a.name.localeCompare(b.name, "en")),
    }))
    .filter((group) => group.companies.length > 0);
}
