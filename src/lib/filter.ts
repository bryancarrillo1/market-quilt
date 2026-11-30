import type { Category, CategoryId, Company } from "@/data/types";

export type CategoryFilter = CategoryId | "all";

export interface FilterOptions {
  query: string;
  category: CategoryFilter;
}

/** Case-insensitive, trimmed match on company name or ticker, combined with a category filter. */
export function filterCompanies(companies: readonly Company[], { query, category }: FilterOptions): Company[] {
  const q = query.trim().toLowerCase();
  return companies.filter((company) => {
    if (category !== "all" && company.category !== category) return false;
    if (q === "") return true;
    return company.name.toLowerCase().includes(q) || company.ticker.toLowerCase().includes(q);
  });
}

export interface CategoryGroup {
  category: Category;
  companies: Company[];
}

/** Groups companies in category order, alphabetical by name within each group. Empty groups are dropped. */
export function groupByCategory(companies: readonly Company[], categories: readonly Category[]): CategoryGroup[] {
  return categories
    .map((category) => ({
      category,
      companies: companies
        .filter((c) => c.category === category.id)
        .sort((a, b) => a.name.localeCompare(b.name, "en")),
    }))
    .filter((group) => group.companies.length > 0);
}
