import type { Sector, SectorId } from "./types";

/**
 * The broad sectors fund fact sheets use, so fund investors recognise them.
 * Each company's sector is our own editorial assignment (no licensed
 * classification data is used). All eleven are listed so Explore can say
 * which ones aren't covered yet. Ordered A–Z.
 */
export const sectors: Sector[] = [
  {
    id: "communication-services",
    name: "Communication services",
    description: "Phone and internet providers, media and entertainment companies, and online platforms.",
  },
  {
    id: "consumer-discretionary",
    name: "Consumer discretionary",
    description: "Things people can put off when money is tight: eating out, travel, cars and home projects.",
  },
  {
    id: "consumer-staples",
    name: "Consumer staples",
    description: "Things people keep buying in good times and bad: groceries, drinks and household goods.",
  },
  {
    id: "energy",
    name: "Energy",
    description: "Companies that find, produce, refine and transport oil and gas.",
  },
  {
    id: "financials",
    name: "Financials",
    description: "Banks, insurers, and the networks and exchanges that move money.",
  },
  {
    id: "health-care",
    name: "Health care",
    description: "Drug and device makers, health insurers, and the suppliers hospitals rely on.",
  },
  {
    id: "industrials",
    name: "Industrials",
    description:
      "Companies that build, move and service things for other businesses, plus business services such as payroll.",
  },
  {
    id: "materials",
    name: "Materials",
    description: "Producers of chemicals, metals, packaging and building materials.",
  },
  {
    id: "real-estate",
    name: "Real estate",
    description: "Companies that own or manage property, from offices and warehouses to cell towers.",
  },
  {
    id: "technology",
    name: "Technology",
    description: "Devices, software, chips and cloud services you may already use every day.",
  },
  {
    id: "utilities",
    name: "Utilities",
    description: "Electric, gas and water companies, many with prices set by regulators.",
  },
];

export function getSector(id: string): Sector | undefined {
  return sectors.find((s) => s.id === id);
}

export function isSectorId(id: string): id is SectorId {
  return sectors.some((s) => s.id === id);
}
