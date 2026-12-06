import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { BriefOrientation } from "@/components/BriefOrientation";
import { CompanyLogo } from "@/components/CompanyLogo";
import { ExploreBackLink, IdeaBackLink } from "@/components/IdeaBackLink";
import { KeepBrowsing } from "@/components/KeepBrowsing";
import { SaveControls } from "@/components/SaveControls";
import { SourceLine } from "@/components/SourceLine";
import { UnavailableField } from "@/components/UnavailableField";
import { getPublishedCompanies, getPublishedCompany, getSummaries } from "@/data/catalog";
import { isBriefReady } from "@/data/companies";
import { getSector } from "@/data/sectors";
import { getTheme } from "@/data/themes";
import { formatDate } from "@/lib/format";

/**
 * Published briefs are prerendered from generateStaticParams. Any other ticker
 * resolves from local data with no network wait, so a blocking render is fine.
 * With Cache Components there is no `dynamicParams = false`: unlisted tickers
 * still render, so the publishing gate lives in getPublishedCompany(), which
 * returns nothing for drafts in production and sends them to not-found.
 */
export const instant = false;

export function generateStaticParams() {
  return getPublishedCompanies().map((company) => ({ ticker: company.ticker }));
}

export async function generateMetadata({ params }: PageProps<"/company/[ticker]">): Promise<Metadata> {
  const { ticker } = await params;
  const company = getPublishedCompany(decodeURIComponent(ticker));
  return { title: company ? `${company.name} (${company.ticker})` : "Company not found" };
}

export default async function BriefPage({ params }: PageProps<"/company/[ticker]">) {
  const { ticker: rawTicker } = await params;
  const ticker = decodeURIComponent(rawTicker);
  const company = getPublishedCompany(ticker);
  // Lowercase tickers are redirected to uppercase in src/proxy.ts before this renders.
  if (!company) notFound();

  const sector = getSector(company.sector);
  const ready = isBriefReady(company);
  const { howItMakesMoney, metric, update, risk, nextQuestion } = company;
  const ideas = company.themes.flatMap((m) => {
    const theme = getTheme(m.theme);
    return theme ? [{ id: theme.id, label: theme.label, name: theme.name }] : [];
  });

  return (
    <article className="brief">
      <nav className="crumbs" aria-label="Back to browsing">
        <Suspense fallback={<ExploreBackLink />}>
          <IdeaBackLink ideas={ideas} />
        </Suspense>
        {sector && (
          <p className="crumbs__sector">
            <Link href={`/sectors/${sector.id}`}>
              <span className="visually-hidden">Sector: </span>
              {sector.name}
            </Link>
          </p>
        )}
      </nav>

      <header className="brief__header">
        <div className="brief__identity">
          <CompanyLogo ticker={company.ticker} name={company.name} size="lg" priority />
          <h1>
            {company.name} <span className="ticker ticker--large">{company.ticker}</span>
          </h1>
        </div>
        <p className="brief__kind">{company.industry}</p>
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
        {ideas.length > 0 && (
          <p className="brief__ideas">
            {ideas.length === 1 ? "Part of the theme" : "Part of the themes"}{" "}
            {ideas.map((idea, i) => (
              <span key={idea.id}>
                {i > 0 && " and "}
                <a href="#ideas">{idea.name}</a>
              </span>
            ))}
          </p>
        )}
        <SaveControls ticker={company.ticker} name={company.name} />
      </header>

      {!ready && (
        <p className="notice-inline">
          This brief is still being researched. Sections that haven&rsquo;t been checked against a primary
          source are marked &ldquo;Not yet verified.&rdquo;
        </p>
      )}

      <BriefOrientation company={company} withRisk questionHref="#question-heading" />

      <nav className="brief__more" aria-label="More in this brief">
        <p className="brief__more-label">Go deeper, at your own pace:</p>
        <ul>
          <li>
            <a href="#how-heading">More on how it makes money</a>
          </li>
          <li>
            <a href="#metric-heading">A number to understand</a>
          </li>
          <li>
            <a href="#update-heading">What changed</a>
          </li>
          <li>
            <a href="#risk-heading">One risk</a>
          </li>
          <li>
            <a href="#question-heading">A question this brief leaves open</a>
          </li>
          {ideas.length > 0 && (
            <li>
              <a href="#ideas">Keep browsing</a>
            </li>
          )}
        </ul>
      </nav>

      <section className="brief__section" aria-labelledby="how-heading">
        <h2 id="how-heading" tabIndex={-1}>
          More on how it makes money
        </h2>
        {howItMakesMoney.status === "verified" ? (
          <>
            {howItMakesMoney.paragraphs.slice(1).map((paragraph) => (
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
        <h2 id="metric-heading" tabIndex={-1}>
          A number to understand
        </h2>
        {metric.status === "verified" ? (
          <>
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
                  <dt>Value</dt>
                  <dd>{metric.value}</dd>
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
        <h2 id="update-heading" tabIndex={-1}>
          What changed
        </h2>
        {update.status === "verified" ? (
          <>
            <p className="update__date">
              <time dateTime={update.publishedDate}>{formatDate(update.publishedDate)}</time> · {update.headline}
            </p>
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
        <h2 id="risk-heading" tabIndex={-1}>
          One risk
        </h2>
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

      <section className="brief__section" aria-labelledby="question-heading">
        <h2 id="question-heading" tabIndex={-1}>
          A question this brief leaves open
        </h2>
        {nextQuestion.status === "verified" ? (
          <>
            <p className="question">{nextQuestion.question}</p>
            <p>
              <strong>Where the answer is disclosed:</strong> {nextQuestion.howToStart}
            </p>
            <SourceLine source={nextQuestion.startHere} label="Start here" />
            {nextQuestion.conceptQuestion && (
              <div className="concept" data-testid="concept-question">
                <p className="concept__label">A concept this touches on</p>
                <p>{nextQuestion.conceptQuestion.question}</p>
                <p className="concept__lookup">Concept to look up: {nextQuestion.conceptQuestion.concept}</p>
              </div>
            )}
          </>
        ) : (
          <UnavailableField field={nextQuestion} />
        )}
      </section>

      <KeepBrowsing company={company} published={getSummaries()} />
    </article>
  );
}
