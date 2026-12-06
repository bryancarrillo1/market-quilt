import type { Company } from "@/data/types";
import { formatDate } from "@/lib/format";
import { SourceLine } from "./SourceLine";
import { UnavailableField } from "./UnavailableField";

/**
 * "The short version" of a brief: how the company makes money, one number with
 * its reporting period, and the latest verified development, each with its
 * source right under the claim. Used on the standalone brief and inside the
 * mock brokerage demo, so both show the same reviewed content.
 *
 * The standalone brief also passes `withRisk` and `questionHref`, so the three
 * things a first session should end with (how it makes money, one risk, what to
 * research next) are all on the first screens. The demo shows its risk inside
 * its cited context instead.
 */
export function BriefOrientation({
  company,
  title = "The short version",
  idPrefix = "orient",
  withRisk = false,
  questionHref,
}: {
  company: Company;
  title?: string;
  /** Keeps heading ids unique if two orientations ever share a page. */
  idPrefix?: string;
  /** Adds a fourth panel with the brief's one risk. */
  withRisk?: boolean;
  /** When set, ends with the brief's open question, linking here for where to start. */
  questionHref?: string;
}) {
  const { howItMakesMoney, metric, update, risk, nextQuestion } = company;

  return (
    <section className="orientation" aria-labelledby={`${idPrefix}-heading`}>
      <h2 id={`${idPrefix}-heading`}>{title}</h2>
      <div className="orientation__grid">
        <section className="orient-card orient-card--business" aria-labelledby={`${idPrefix}-money`}>
          <h3 id={`${idPrefix}-money`}>How it makes money</h3>
          {howItMakesMoney.status === "verified" ? (
            <>
              <p>{howItMakesMoney.paragraphs[0]}</p>
              <SourceLine source={howItMakesMoney.source} compact />
            </>
          ) : (
            <UnavailableField field={howItMakesMoney} />
          )}
        </section>

        <section className="orient-card orient-card--number" aria-labelledby={`${idPrefix}-number`}>
          <h3 id={`${idPrefix}-number`}>One number</h3>
          {metric.status === "verified" ? (
            <>
              <p className="orient-card__value" aria-hidden="true">
                {metric.value}
              </p>
              <p className="orient-card__headline" data-testid="metric-headline">
                {metric.headline}
              </p>
              <p className="orient-card__period" data-testid="orient-period">
                {metric.period}
              </p>
              <SourceLine source={metric.source} compact />
            </>
          ) : (
            <UnavailableField field={metric} />
          )}
        </section>

        <section className="orient-card orient-card--news" aria-labelledby={`${idPrefix}-news`}>
          <h3 id={`${idPrefix}-news`}>What changed recently</h3>
          {update.status === "verified" ? (
            <>
              <p className="orient-card__date">
                <time dateTime={update.publishedDate}>{formatDate(update.publishedDate)}</time> · {update.headline}
              </p>
              <p>{update.whatHappened}</p>
              <SourceLine source={update.source} compact />
            </>
          ) : (
            <UnavailableField field={update} />
          )}
        </section>

        {withRisk && (
          <section className="orient-card orient-card--risk" aria-labelledby={`${idPrefix}-risk`}>
            <h3 id={`${idPrefix}-risk`}>A risk to know</h3>
            {risk.status === "verified" ? (
              <>
                <p>{risk.summary}</p>
                <SourceLine source={risk.source} compact />
              </>
            ) : (
              <UnavailableField field={risk} />
            )}
          </section>
        )}
      </div>

      {questionHref && nextQuestion.status === "verified" && (
        <p className="orientation__question" data-testid="orient-question">
          <span className="orientation__question-label">Still open:</span> {nextQuestion.question}{" "}
          <a href={questionHref}>
            Where to start<span aria-hidden="true"> ↓</span>
          </a>
        </p>
      )}
    </section>
  );
}
