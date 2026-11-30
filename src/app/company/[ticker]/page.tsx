import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SaveControls } from "@/components/SaveControls";
import { SourceLine } from "@/components/SourceLine";
import { UnavailableField } from "@/components/UnavailableField";
import { UseQuestionButton } from "@/components/UseQuestionButton";
import { companies, getCategory, getCompany, isBriefReady } from "@/data/companies";
import { formatDate } from "@/lib/format";

/**
 * The six briefs are prerendered from generateStaticParams. Any other ticker
 * resolves from local data with no network wait, so a blocking render is fine.
 */
export const instant = false;

export function generateStaticParams() {
  return companies.map((company) => ({ ticker: company.ticker }));
}

export async function generateMetadata({ params }: PageProps<"/company/[ticker]">): Promise<Metadata> {
  const { ticker } = await params;
  const company = getCompany(decodeURIComponent(ticker));
  return { title: company ? `${company.name} (${company.ticker})` : "Company not found" };
}

export default async function BriefPage({ params }: PageProps<"/company/[ticker]">) {
  const { ticker: rawTicker } = await params;
  const ticker = decodeURIComponent(rawTicker);
  const company = getCompany(ticker);
  // Lowercase tickers are redirected to uppercase in src/proxy.ts before this renders.
  if (!company) notFound();

  const category = getCategory(company.category);
  const ready = isBriefReady(company);
  const { howItMakesMoney, metric, update, risk, nextQuestion } = company;

  return (
    <article className="brief">
      <p className="back-link">
        <Link href="/">
          <span aria-hidden="true">← </span>Back to Explore
        </Link>
      </p>

      <header className="brief__header">
        <p className="brief__eyebrow">{category?.name}</p>
        <h1>
          {company.name} <span className="ticker ticker--large">{company.ticker}</span>
        </h1>
        <p className="brief__oneliner">{company.oneLiner}</p>
        <p className="brief__freshness">
          <span className="badge">Editorial snapshot</span>{" "}
          {company.lastReviewed ? (
            <>
              Last reviewed <time dateTime={company.lastReviewed}>{formatDate(company.lastReviewed)}</time>
            </>
          ) : (
            <>Not yet reviewed: brief in progress</>
          )}
        </p>
        <SaveControls ticker={company.ticker} name={company.name} />
      </header>

      {nextQuestion.status === "verified" && (
        <aside className="callout" aria-labelledby="callout-heading">
          <h2 id="callout-heading" className="callout__heading">
            Before you decide to buy, wait, or pass, find out:
          </h2>
          <p className="callout__question">{nextQuestion.question}</p>
          <div className="question-actions">
            <UseQuestionButton ticker={company.ticker} name={company.name} question={nextQuestion.question} />
            <a href="#next-question">How to start answering it</a>
          </div>
        </aside>
      )}

      {!ready && (
        <p className="notice-inline">
          This brief is still being researched. Sections that haven&rsquo;t been checked against a primary
          source are marked &ldquo;Not yet verified.&rdquo;
        </p>
      )}

      <section className="brief__section" aria-labelledby="how-heading">
        <h2 id="how-heading">How it makes money</h2>
        {howItMakesMoney.status === "verified" ? (
          <>
            {howItMakesMoney.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {howItMakesMoney.terms.length > 0 && (
              <dl className="terms">
                {howItMakesMoney.terms.map(({ term, definition }) => (
                  <div key={term}>
                    <dt>{term}</dt>
                    <dd>{definition}</dd>
                  </div>
                ))}
              </dl>
            )}
            <SourceLine source={howItMakesMoney.source} />
          </>
        ) : (
          <UnavailableField field={howItMakesMoney} />
        )}
      </section>

      <section className="brief__section" aria-labelledby="metric-heading">
        <h2 id="metric-heading">A number to understand</h2>
        {metric.status === "verified" ? (
          <>
            <p className="metric__headline" data-testid="metric-headline">
              {metric.headline}
            </p>
            <p>
              <strong>What this number means:</strong> {metric.howToRead}
            </p>
            <p>
              <strong>Why it matters:</strong> {metric.whyItMatters}
            </p>
            <div className="metric" data-testid="metric">
              <p className="metric__name">The details</p>
              <dl className="metric__facts">
                <div>
                  <dt>Exact measure</dt>
                  <dd>{metric.name}</dd>
                </div>
                <div>
                  <dt>Units</dt>
                  <dd data-testid="metric-units">{metric.units}</dd>
                </div>
                <div>
                  <dt>Reporting period</dt>
                  <dd data-testid="metric-period">{metric.period}</dd>
                </div>
                {metric.context && (
                  <div>
                    <dt>{metric.contextLabel ?? "Context"}</dt>
                    <dd>{metric.context}</dd>
                  </div>
                )}
              </dl>
            </div>
            <SourceLine source={metric.source} />
          </>
        ) : (
          <UnavailableField field={metric} />
        )}
      </section>

      <section className="brief__section" aria-labelledby="update-heading">
        <h2 id="update-heading">What changed</h2>
        {update.status === "verified" ? (
          <>
            <p className="update__date">
              <time dateTime={update.publishedDate}>{formatDate(update.publishedDate)}</time>
            </p>
            <h3>{update.headline}</h3>
            <p>{update.whatHappened}</p>
            <p>
              <strong>Why look closer:</strong> {update.whyInvestigate}
            </p>
            <SourceLine source={update.source} />
            {update.additionalSources?.map((source) => (
              <SourceLine key={source.url} source={source} label="Also see" />
            ))}
          </>
        ) : (
          <UnavailableField field={update} />
        )}
      </section>

      <section className="brief__section" aria-labelledby="risk-heading">
        <h2 id="risk-heading">One risk</h2>
        {risk.status === "verified" ? (
          <>
            <p>{risk.summary}</p>
            <p className="risk__heading">
              How {company.name} puts it in the filing: <q>{risk.heading}</q>
            </p>
            <SourceLine source={risk.source} />
          </>
        ) : (
          <UnavailableField field={risk} />
        )}
      </section>

      <section className="brief__section brief__section--question" aria-labelledby="next-question">
        <h2 id="next-question" tabIndex={-1}>
          Your next question
        </h2>
        {nextQuestion.status === "verified" ? (
          <>
            <p className="question">{nextQuestion.question}</p>
            <div className="question-actions">
              <UseQuestionButton ticker={company.ticker} name={company.name} question={nextQuestion.question} />
            </div>
            <p>
              <strong>How to start:</strong> {nextQuestion.howToStart}
            </p>
            <SourceLine source={nextQuestion.startHere} label="Start here" />
            {nextQuestion.conceptQuestion && (
              <div className="concept" data-testid="concept-question">
                <p className="concept__label">Optional: go a step further</p>
                <p>{nextQuestion.conceptQuestion.question}</p>
                <p className="concept__lookup">Concept to look up: {nextQuestion.conceptQuestion.concept}</p>
              </div>
            )}
            <p className="pass-note">
              If you can&rsquo;t answer this, or the answer doesn&rsquo;t convince you, passing or waiting is a
              reasonable decision. Write down why on your shortlist so you remember.
            </p>
          </>
        ) : (
          <UnavailableField field={nextQuestion} />
        )}
      </section>
    </article>
  );
}
