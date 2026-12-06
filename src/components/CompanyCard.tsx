import Link from "next/link";
import type { CompanySummary } from "@/data/types";
import { CompanyLogo } from "./CompanyLogo";

type CardProps = {
  company: CompanySummary;
  headingLevel?: 2 | 3 | 4;
} & (
  | { variant?: "compact" }
  | {
      /** On an idea page: how the company fits (a short mechanism label plus one line), linking back via `?idea=`. */
      variant: "theme";
      themeId: string;
      mechanism: string;
      reason: string;
    }
);

/**
 * Compact cards (home, sector pages, search) show the name, ticker, the
 * one-liner and, when the one-liner doesn't already say it, one distinct
 * reason to open the brief. Idea cards lead with how the company fits the idea,
 * so members can be told apart at a glance. The whole card is clickable through
 * its one link.
 */
export function CompanyCard(props: CardProps) {
  const { company, headingLevel = 3 } = props;
  const Heading = (["h2", "h3", "h4"] as const)[headingLevel - 2];

  const href = props.variant === "theme" ? `/company/${company.ticker}?idea=${props.themeId}` : `/company/${company.ticker}`;

  return (
    <article
      className={props.variant === "theme" ? "card card--theme" : "card"}
      data-testid="company-card"
      data-ticker={company.ticker}
      id={props.variant === "theme" ? `fit-${company.ticker}` : undefined}
    >
      <div className="card__header">
        <CompanyLogo ticker={company.ticker} name={company.name} size="sm" />
        <Heading className="card__title">{company.name}</Heading>
        <span className="ticker" aria-label={`Ticker ${company.ticker}`}>
          {company.ticker}
        </span>
      </div>
      {!company.ready && (
        <p className="card__meta">
          <span className="badge badge--progress">Brief in progress</span>
        </p>
      )}
      {props.variant === "theme" ? (
        <>
          <p className="card__mechanism">
            <span className="mechanism-tag" data-testid="card-mechanism">
              {props.mechanism}
            </span>
          </p>
          <p className="card__reason" data-testid="card-fit">
            {props.reason}
          </p>
          <p className="card__description card__description--muted">{company.oneLiner}</p>
        </>
      ) : (
        <>
          <p className="card__description">{company.oneLiner}</p>
          {company.hook && (
            <p className="card__reason">
              <strong>What stands out:</strong> {company.hook}
            </p>
          )}
        </>
      )}
      <Link className="card__link" href={href}>
        Read the brief<span className="visually-hidden"> for {company.name}</span>
        <span aria-hidden="true">&nbsp;→</span>
      </Link>
    </article>
  );
}
