import Link from "next/link";
import { getCategory, isBriefReady } from "@/data/companies";
import type { Company } from "@/data/types";

export function CompanyCard({ company }: { company: Company }) {
  const ready = isBriefReady(company);
  const category = getCategory(company.category);

  return (
    <article className="card" data-testid="company-card" data-ticker={company.ticker}>
      <div className="card__header">
        <h3 className="card__title">{company.name}</h3>
        <span className="ticker" aria-label={`Ticker ${company.ticker}`}>
          {company.ticker}
        </span>
      </div>
      <p className="card__meta">
        {category?.name}
        {!ready && <span className="badge badge--progress">Brief in progress</span>}
      </p>
      <p className="card__description">{company.oneLiner}</p>
      <Link className="card__link" href={`/company/${company.ticker}`}>
        Read the brief<span className="visually-hidden"> for {company.name}</span>
        <span aria-hidden="true"> →</span>
      </Link>
    </article>
  );
}
