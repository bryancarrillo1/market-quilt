# Source verification log

Each figure and factual claim shown on a brief is checked against the primary source cited next to it. A row passes only if the document supports **the specific claim, the figure, and the period** as worded on the brief. Anything that fails or can't be reached ships as `unavailable` in `src/data/companies/` and is listed under **Open gaps**.

Interpretive sentences ("why it matters", "why look closer", the next question) are editorial. They are marked *editorial* below, and the facts they rely on are checked.

Explore cards add two kinds of claim, logged the same way: a **card hook** ("What stands out", shown on home and sector cards) and **theme memberships** ("Why it's here", shown on theme pages and on the brief with the source). Each membership must support the theme's published inclusion rule (`src/data/themes.ts`). The six Phase 1 companies' hooks and memberships are logged in [Explore cards and themes: Phase 1 companies](#explore-cards-and-themes-phase-1-companies) at the end; the three new companies' are in their own sections.

**How documents were retrieved (AAPL, MSFT, WMT, V, MA, reviewed 2026-11-30; MCD, ISRG, ADP and the Explore card and theme claims, reviewed 2026-12-03).** Filing lists came from EDGAR's `data.sec.gov/submissions` API. Each 10-K, 10-Q and earnings-release exhibit was downloaded from `www.sec.gov/Archives` (SEC asks for a declared User-Agent, which the repo owner supplied locally), converted to text, and searched directly. Earnings releases are cited by their EDGAR Exhibit 99.1 copy, the release exactly as the company furnished it to the SEC. Investor-relations pages often block automated fetches, and the EDGAR copy is the same document. Publication dates are the release dateline or the EDGAR filing date, and they're separate from each brief's `lastReviewed`.

---

## COST: Costco Wholesale

**Reviewed:** 2026-11-29 (`lastReviewed` in `companies.ts`)

### Documents

| ID | Document | URL | Published | How it was checked |
|---|---|---|---|---|
| 10-K | Costco Wholesale Corporation Form 10-K, fiscal year ended August 30, 2026 | https://www.sec.gov/Archives/edgar/data/909832/000090983226000093/cost-20260830.htm | Filed 2026-10-07 (EDGAR index: Filing Date 2026-10-07, Accepted 2026-10-06, Period of Report 2026-08-30) | Downloaded the full filing from EDGAR and searched the text directly |
| OCT | "Costco Wholesale Corporation Reports October Sales Results" | https://investor.costco.com/news/news-details/2026/Costco-Wholesale-Corporation-Reports-October-Sales-Results/default.aspx | 2026-11-04 (dateline "ISSAQUAH, Wash., Nov. 04, 2026") | Read the IR page through a fetch tool. Downloaded and read the identical release PDF from Costco's IR CDN: `https://s201.q4cdn.com/287523651/files/doc_news/Costco-Wholesale-Corporation-Reports-October-Sales-Results-2026.pdf` |
| Q4 | "Costco Wholesale Corporation Reports Fourth Quarter and Fiscal Year 2026 Operating Results" | https://investor.costco.com/news/news-details/2026/Costco-Wholesale-Corporation-Reports-Fourth-Quarter-and-Fiscal-Year-2026-Operating-Results/default.aspx | 2026-09-24 (dateline "ISSAQUAH, Wash., Sept. 24, 2026") | Read the IR page through a fetch tool. Downloaded and read the release PDF from Costco's IR CDN: `https://s201.q4cdn.com/287523651/files/doc_news/Costco-Wholesale-Corporation-Reports-Fourth-Quarter-and-Fiscal-Year-2026-Operating-Results-2026.pdf` |

The investor.costco.com HTML pages return 403 to command-line requests but load in a browser. Their text matched the PDFs.

### Claims

| Field | Shown on the brief | Source · location | Supporting text (excerpt) | Result |
|---|---|---|---|---|
| How it makes money | Low prices from a limited selection sold in high volume; operates profitably at significantly lower gross margins than most other retailers | 10-K · Item 1 Business | "offering low prices on a limited selection of nationally-branded and private-label products … will produce high sales volumes and rapid inventory turnover … enable us to operate profitably at significantly lower gross margins (net sales less merchandise costs) than most other retailers" | ✅ |
| How it makes money | Annual membership fee is $65 in the U.S. | 10-K · Item 1, Membership | "Our annual fee for memberships is $65 in the U.S., varies in other countries and includes a free household card." | ✅ |
| How it makes money | Membership fees of $5.9 billion in fiscal 2026 | 10-K · Item 7, Membership Fees | Table: "Membership fees $ 5,907" (millions, 2026). "Membership fee revenue increased 11% to $5,907" | ✅ (rounded from $5,907M) |
| How it makes money | $297.2 billion in net sales in fiscal 2026 | 10-K · Item 7 (Net sales $297,247M); Q4 release | Q4: "Net sales for the fiscal year increased 10.1 percent, to $297.2 billion" | ✅ |
| How it makes money | Costco calls the membership format integral to its profitability | 10-K · Item 7 | "The membership format is integral to our business and profitability." | ✅ |
| How it makes money | 92.3% of U.S. and Canadian members renewed at the end of fiscal 2026 | 10-K · Item 1 and Item 7 | "Our member renewal rate was 92.3% in the U.S. and Canada and 89.8% worldwide at the end of 2026." | ✅ The brief simplifies: Costco calculates the rate on a trailing basis (renewals 7–18 months before the reporting date) |
| How it makes money | 42.3 million of 84.1 million paid members are Executive members ("about half") | 10-K · Item 1 | "Paid members … 84,100" (thousands, 2026); "Executive members represented 42,300 … of total paid members in 2026" | ✅ 50.3%. Costco notes paid-member counts include memberships expired within the prior 12 months |
| Term: Gross margin | Net sales minus what the goods cost Costco | 10-K · Item 1 | "gross margins (net sales less merchandise costs)" | ✅ |
| Term: Executive membership | Reward of generally 2% on qualified purchases, up to an annual maximum | 10-K · Item 1 | "earn an Executive reward, generally 2% on qualified purchases, subject to an annual maximum value" | ✅ |
| Metric: name | "Comparable sales excluding the impacts from changes in gasoline prices and foreign exchange (Total Company)" | OCT · second comparable sales table | Table heading: "Comparable sales excluding the impacts from changes in gasoline prices and foreign exchange were as follows:"; row "Total Company" | ✅ Exact source wording; "(Total Company)" is the row label |
| Metric: value | 7.3% | OCT · same table, "4 Weeks" column | "Total Company 7.3% … 7.5%" (4 Weeks, 9 Weeks) | ✅ |
| Metric: period | Retail month of October, four weeks ended November 1, 2026 | OCT · first paragraph | "net sales of $24.50 billion for the retail month of October, the four weeks ended November 1, 2026" | ✅ |
| Metric: headline | "Comparable sales rose 7.3% from a year earlier, excluding gas price and currency effects." | OCT · adjusted comparable sales table, "4 Weeks" column | "Comparable sales excluding the impacts from changes in gasoline prices and foreign exchange …"; "Total Company 7.3%" | ✅ Same figure and period as the exact measure below it |
| Metric: what this number means | "Comparable sales measure dollars spent. Sales can rise because shoppers visit more often, buy more, or pay higher prices." | 10-K · Item 7 | "Comparable sales is defined as net sales from warehouses operating for more than one year"; growth comes from "shopping frequency … and the amount they spend on each visit (average ticket)" | ✅ The definition is a dollar measure; the neutral wording is *editorial* |
| Metric: units | Percent change in sales dollars from the same four weeks a year earlier | OCT | Comparable sales are year-over-year percent changes; the release reports net sales "an increase of 12.6 percent from $21.75 billion last year" | ✅ |
| Metric: context | Unadjusted Total Company comparable sales rose 11.1% over the same four weeks | OCT · first comparable sales table | "Total Company 11.1% … 11.3%" | ✅ |
| Metric: why it matters | Comparable sales only count warehouses open more than a year; removing gas prices and FX shows core-business growth without those outside effects | 10-K · Item 7 | "Comparable sales is defined as net sales from warehouses operating for more than one year, including remodels, relocations, and expansions." Gasoline and FX are named as factors "beyond our control" | ✅ Facts checked; the interpretation is *editorial* |
| What changed: date | Sep 24, 2026 | Q4 · dateline | "ISSAQUAH, Wash., Sept. 24, 2026" | ✅ |
| What changed | 16 weeks ended August 30, 2026: net sales up 11.2% to $93.9 billion | Q4 · paragraphs 1–2 | "operating results for the 16-week fourth quarter … ended August 30, 2026"; "Net sales for the quarter increased 11.2 percent, to $93.9 billion, from $84.4 billion last year." | ✅ |
| What changed | Net income $2.998 billion, $6.75 per diluted share, vs. $5.87 a year earlier | Q4 | "Net income for the fourth quarter was $2.998 billion, $6.75 per diluted share, compared to $2.610 billion, $5.87 per diluted share, last year." | ✅ |
| What changed: why look closer | $0.15 per share was a one-time benefit from tariff refunds, less the part reinvested in member value | Q4 | "positively impacted by a non-recurring benefit of $0.15 per diluted share from IEEPA tariff refunds received in the quarter, less partial reinvestment of those refunds in increased member values" | ✅ The advice to subtract it is *editorial* |
| Risk: heading | "We are highly dependent on the financial performance of our U.S. and Canadian operations." | 10-K · Item 1A, Business and Operating Risks | Verbatim heading | ✅ |
| Risk | U.S. and Canada were 86% of net sales and 83% of operating income in fiscal 2026 | 10-K · Item 1A | "highly dependent on our U.S. and Canadian operations, which comprised 86% and 83% of net sales and operating income in 2026" | ✅ |
| Risk | California was 26% of U.S. net sales | 10-K · Item 1A | "our California operations, which comprised 26% of U.S. net sales in 2026" | ✅ |
| Risk | A substantial slowdown or sustained decline there could materially hurt results | 10-K · Item 1A | "Any substantial slowing or sustained decline in these operations could materially adversely affect our business and financial results." | ✅ |
| Next question: how to start | Fiscal 2026 comparable sales rose 8%, helped by +5% average ticket and +3% shopping frequency | 10-K · Item 7, Net Sales | "an increase in comparable sales of $22,457 or 8%. Comparable sales were positively impacted by increases of 5% in average ticket and 3% in shopping frequency." | ✅ |
| Next question: how to start | Monthly releases like October's don't break out traffic and ticket | OCT | No shopping-frequency or average-ticket figures appear in the release | ✅ Absence confirmed by reading the full release |
| Next question / optional concept question | Research question, plus "How does Costco's price-to-earnings ratio compare with its own historical range, and what might explain the difference?" (concept: P/E ratio) | — | — | *Editorial*, no figures. Readers look up the concept and the numbers themselves |
| Card one-liner (Explore) | Members-only warehouse stores selling a limited range of goods in bulk at low prices | 10-K · Item 1 | "We operate membership warehouses … offering low prices on a limited selection" | ✅ |

### Open gaps: COST

None. Every Costco figure and factual claim was found in the cited document.

Two things to keep in mind:
- The brief rounds membership fees ($5,907M → $5.9B) and simplifies how the renewal rate is calculated (see the notes above).
- The figures are a snapshot as of 2026-11-29. Costco's next monthly sales release (November) and its Q1 FY2027 results will replace the October metric and the Q4 event.

---

## AAPL: Apple

**Reviewed:** 2026-11-30 (`lastReviewed` in `aapl.ts`)

### Documents

| ID | Document | URL | Published | How it was checked |
|---|---|---|---|---|
| 10-K | Apple Inc. Form 10-K, fiscal year ended September 26, 2026 | https://www.sec.gov/Archives/edgar/data/320193/000032019326000026/aapl-20260926.htm | Filed 2026-11-03 (EDGAR submissions index: filingDate 2026-11-03, reportDate 2026-09-26) | Downloaded the full filing from EDGAR and searched the text directly |
| Q4 | "Apple reports fourth quarter results" (Exhibit 99.1 to Form 8-K) | https://www.sec.gov/Archives/edgar/data/320193/000032019326000024/a8-kex991q4202609262026.htm | 2026-11-02 (8-K Item 2.02: "On November 2, 2026, Apple Inc. … issued a press release") | Downloaded the exhibit from EDGAR and read it in full, including the tables |

The brief cites the EDGAR copy of the press release. It's the release as Apple furnished it to the SEC, and it can be fetched reliably.

### Claims

| Field | Shown on the brief | Source · location | Supporting text (excerpt) | Result |
|---|---|---|---|---|
| How it makes money | Products brought in $355.5 billion of $478.8 billion in net sales in fiscal 2026 | Q4 · statement of operations, Twelve Months Ended; 10-K · Item 7 | "Products $ … 355,533"; "Total net sales (1) … 478,834" (millions) | ✅ Rounded |
| How it makes money | iPhone $254.1 billion | 10-K · Item 7, Products and Services Performance | "iPhone $ 254,098 21 %" | ✅ Rounded |
| How it makes money | Services $123.3 billion | 10-K · Item 7 | "Services (1) 123,301 13 %" | ✅ Rounded |
| How it makes money | Services include advertising (including licensing deals), AppleCare, cloud, App Store, subscriptions such as Apple Music and Apple TV, payment services | 10-K · Item 1, Services | "The Company's advertising services include third-party licensing arrangements and the Company's own advertising platforms." AppleCare, Cloud Services, Digital Content (App Store; "Apple Music®", "Apple TV®"), Payment Services are listed headings | ✅ |
| How it makes money | Google pays to offer its search on Apple devices | 10-K · Item 1A | "the Company earns revenue from licensing arrangements with Google LLC ("Google") and other companies to offer their search services on the Company's platforms and applications" | ✅ |
| How it makes money | For third-party apps, Apple counts only the commission it keeps | 10-K · Note 1, Revenue | "the Company accounts for all third-party application–related sales on a net basis by recognizing in Services net sales only the commission it retains" | ✅ |
| How it makes money | Services gross margin 76.2%, products 39.3% | 10-K · Item 7, Gross Margin | "Gross margin percentage: Products 39.3 % … Services 76.2 %" (2026) | ✅ |
| How it makes money | Services produced about 40% of total gross margin | 10-K · Item 7, Gross Margin | "Services 93,943"; "Total gross margin $ 233,602" | ✅ Calculation: 93,943 ÷ 233,602 = 40.2% |
| Term: Fiscal 2026 | 52 weeks ended September 26, 2026 | 10-K · Note 1 | "The Company's fiscal years 2026, 2025 and 2024 spanned 52 weeks each." | ✅ |
| Term: Gross margin | Net sales minus cost of sales | Q4 · statement of operations | "Total net sales … Total cost of sales … Gross margin" (54,820 = 114,477 − 59,657) | ✅ Definition is *editorial*, consistent with the statement |
| Metric: name | "Services net sales (Net sales by category: Services)" | 10-K · Item 7 | Table "net sales by category" row "Services (1)"; text: "Services net sales increased during 2026" | ✅ |
| Metric: value / headline | $123.3 billion, up 13%, 26% of net sales | 10-K · Item 7 | "Services (1) 123,301 13 %"; "Total net sales $ 478,834" | ✅ 123,301 ÷ 478,834 = 25.7%, shown as 26% |
| Metric: units | U.S. dollars of net sales, reported as $123,301 million | 10-K · Item 7 | "(dollars in millions)" | ✅ |
| Metric: period | Fiscal 2026, 52 weeks ended September 26, 2026 | 10-K · cover and Note 1 | "For the fiscal year ended September 26, 2026"; "spanned 52 weeks" | ✅ |
| Metric: what this number means | Revenue that bundles many services; growth drivers named (advertising and cloud), no per-service figure | 10-K · Item 7 | "Services net sales increased during 2026 compared to 2025 primarily due to higher net sales from advertising and cloud services." | ✅ Searched the 10-K: "advertising" appears only in qualitative text, with no separate dollar figures for individual services |
| Metric: context | Services gross margin 76.2% in 2026, 75.4% in 2025; Products 39.3% | 10-K · Item 7, Gross Margin | "Services 76.2 % 75.4 % 73.9 %"; "Products 39.3 %" | ✅ |
| Metric: why it matters | 26% of net sales but about 40% of gross margin; Services net sales include part of the price of some devices | 10-K · Item 7 | Figures above; footnote: "Services net sales include amortization of the deferred value of services bundled in the sales price of certain products." | ✅ Interpretation is *editorial* |
| What changed: date | Nov 2, 2026 | 8-K · Item 2.02 | "On November 2, 2026, Apple Inc. … issued a press release" | ✅ |
| What changed | Quarter ended September 26, 2026: revenue +12% to $114.5 billion; diluted EPS +14% to $2.10 | Q4 · paragraph 1 | "quarterly revenue of $114.5 billion, up 12 percent year over year … Diluted earnings per share was $2.10, up 14 percent year over year" | ✅ |
| What changed | Services revenue all-time high of $31.6 billion | Q4 · subheading and table | "Services revenue reaches new all-time high"; "Services 31,573" (Three Months Ended September 26, 2026) | ✅ Rounded |
| What changed | Full-year revenue a record $479 billion | Q4 · CFO quote | "all-time record revenue of $479 billion" | ✅ |
| What changed: why look closer | 47.9% gross margin included about 1 point from tariff refunds; EPS included $0.05 | Q4 · paragraph 1 | "Company gross margin was 47.9 percent, including a favorable impact of approximately 1 percentage point from tariff refunds … included a favorable impact of $0.05 from tariff refunds" | ✅ |
| What changed: why look closer | Memory and storage costs rising, expected to intensify | 10-K · Item 7, Macroeconomic Conditions | "rising costs driven by industry-wide supply-demand imbalances for key components, including advanced semiconductors, memory and storage. The Company expects these trends to intensify for memory and storage components." | ✅ The brief cites the 10-K for this claim as "Also see" under What changed (`additionalSources`). The 10-K was filed 2026-11-03, the day after the release. The advice to check margins without refunds is *editorial* |
| Risk: heading | "The technology industry, including, in some instances, the Company, is subject to intense media, political and regulatory scrutiny, which exposes the Company to increasing regulation, government investigations, legal actions and penalties." | 10-K · Item 1A, Legal and Regulatory Compliance Risks | Verbatim heading | ✅ |
| Risk | Apple keeps a commission on many App Store sales | 10-K · Item 1A | "the Company may retain a commission from sales of applications and sales of digital services or goods initiated within an application" | ✅ |
| Risk | A U.S. court order currently bars any commission on purchases completed through links out of third-party apps; still under appeal | 10-K · Item 1A (same heading) | "currently subject to a court-ordered injunction in the U.S. preventing it from imposing any commission or fee on purchases of digital goods and services completed using external links contained within third-party iOS and iPadOS applications … The Ninth Circuit Court's decision is currently being reviewed by the U.S. Supreme Court" | ✅ |
| Risk | Such restrictions could materially hurt revenue and gross margin | 10-K · Item 1A | "To the extent the Company is disallowed or restricted in its ability to charge such commissions in the U.S., or if similar restrictions are imposed or expanded in other jurisdictions, the Company's business, revenue, gross margin … could be materially and adversely affected." | ✅ |
| Risk | Google search licensing deals caught up in antitrust proceedings | 10-K · Item 1A (same heading) | "certain of these arrangements are currently subject to government investigations and legal proceedings. On August 5, 2024, Google was found to have violated U.S. antitrust laws." | ✅ |
| Next question: how to start | Services gross margin 73.9% (2024), 75.4% (2025), 76.2% (2026) in the annual report | 10-K · Item 7, Gross Margin | "Services 76.2 % 75.4 % 73.9 %" | ✅ |
| Next question: how to start | Each quarterly release lists Services net sales and Services cost of sales | Q4 · statement of operations | "Net sales: Products … Services 31,573"; "Cost of sales: Products … Services 7,593" | ✅ That gives (31,573 − 7,593) ÷ 31,573 = 76.0% for Q4. Apple's 10-Qs weren't downloaded, so the brief doesn't claim anything about their tables |
| Next question | "How is Services gross margin changing while courts and regulators limit App Store commissions, and what else could be moving it?" | — | — | *Editorial*. Revised 2026-11-30 from "Is Services gross margin holding up as courts and regulators limit…", which implied the margin could show the commission effect |
| Next question: how to start | Services gross margin covers all services together; Apple doesn't report App Store revenue or margin separately, so it can't isolate commission limits | 10-K · Item 1, Item 7, Note 1 | Services are reported as one line ("Services (1) 123,301"). Apple names drivers only qualitatively ("primarily due to higher net sales from advertising and cloud services"). App Store sales are recorded net ("recognizing in Services net sales only the commission it retains") | ✅ Searched the 10-K: no App Store revenue or margin figure |
| Next question: how to start | Apple attributes 2026's change to a different mix of services, partially offset by higher costs | 10-K · Item 7, Services Gross Margin | "Services gross margin percentage increased during 2026 compared to 2025 primarily due to a different mix of services, partially offset by higher costs." | ✅ |
| Next question: how to start | Item 3 covers the Epic Games case and EU DMA investigations | 10-K · Item 3 | Subheadings "Digital Markets Act Investigations", "Epic Games" | ✅ |
| Next question: publicly answerable? | Yes. Services gross margin can be worked out every quarter from the release, it is stated annually in the 10-K, and legal developments are in Item 3 | — | — | ✅ |
| Next question / concept | Research question, plus "How much of Apple's growth in earnings per share comes from buying back its own shares rather than from higher net income?" (concept: share buybacks and EPS) | — | — | *Editorial*, no figures. It can be answered from the 10-K: net income, diluted EPS and share counts are on the statement of operations, and repurchases are on the cash flow statement |
| Card one-liner (Explore) | Designs the iPhone, Mac and other devices, and sells services such as the App Store, iCloud and Apple Music | 10-K · Item 1; Q4 · boilerplate | "designs, manufactures and markets smartphones, personal computers, tablets…"; "services including the App Store, Apple Music, Apple Pay, iCloud, and Apple TV" | ✅ |

### Open gaps: AAPL

None. Every Apple figure and factual claim was found in the cited document.

Things to keep in mind:
- Figures are rounded from millions, and the 26% and 40% shares are calculations, shown above.
- Apple's next quarterly report (Q1 fiscal 2027, the December quarter) will replace the update. The fiscal 2027 10-K will replace the metric.

---

## MSFT: Microsoft

**Reviewed:** 2026-11-30 (`lastReviewed` in `msft.ts`)

### Documents

| ID | Document | URL | Published | How it was checked |
|---|---|---|---|---|
| 10-Q | Microsoft Corporation Form 10-Q, quarter ended September 30, 2026 | https://www.sec.gov/Archives/edgar/data/789019/000119312526436133/msft-20260930.htm | Filed 2026-10-28 (EDGAR submissions index) | Downloaded the full filing from EDGAR and searched the text directly |
| Q1 | "Microsoft Announces First Quarter Results" (Exhibit 99.1 to Form 8-K) | https://www.sec.gov/Archives/edgar/data/789019/000119312526436122/msft-ex99_1.htm | 2026-10-28 (dateline "REDMOND, Wash. — October 28, 2026") | Downloaded the exhibit from EDGAR and read it in full |

The brief uses the Q1 fiscal 2027 10-Q rather than the fiscal 2026 10-K (filed 2026-07-29). Microsoft changed its reportable segments in September 2026, and the 10-Q is the first filing to describe the new segments and to report Azure revenue in dollars.

### Claims

| Field | Shown on the brief | Source · location | Supporting text (excerpt) | Result |
|---|---|---|---|---|
| How it makes money | Azure rents out computing, storage and AI infrastructure that customers pay for as they use it | 10-Q · Note 16 | "Azure, comprising consumption-based services across non-GPU workloads, including compute, data and analytics, storage, networking, and security; and GPU workloads, including GPU infrastructure-as-a-service and Foundry" | ✅ "Pay for as they use it" is the plain-language rendering of "consumption-based" |
| How it makes money | Azure $33.2 billion of $92.3 billion revenue, quarter ended September 30, 2026; largest product line | 10-Q · Note 16, revenue by product and service offerings | "Azure $ 33,165 … Microsoft 365 cloud 27,778 … Total $ 92,279" | ✅ Azure is the largest line in the table |
| How it makes money | Microsoft 365 cloud $27.8 billion: Microsoft 365 subscriptions for businesses and consumers, Copilot, GitHub, security | 10-Q · Note 16 | "Microsoft 365 cloud, including Microsoft 365 commercial cloud, comprising Microsoft 365 commercial subscriptions and services, GitHub cloud … Microsoft 365 Copilot, GitHub Copilot, and security offerings … and Microsoft 365 consumer cloud" | ✅ |
| How it makes money | Licenses Windows Server and SQL Server that customers run on their own computers | 10-Q · Note 16 | "Server products, comprising SQL Server, Windows Server … and other on-premises offerings" | ✅ |
| How it makes money | Consumer: search and advertising (Bing, LinkedIn), Xbox, Windows licences sold through PC makers | 10-Q · Note 16 | "Search and advertising, including Bing, Microsoft Edge, LinkedIn Marketing Solutions …"; "XBOX …"; "Windows Pro and non-Pro licenses sold through the OEM channel" | ✅ |
| How it makes money | $677 billion committed by business customers; about 30% of total backlog recognized over the next 12 months | 10-Q · Note 11 | "Revenue allocated to remaining performance obligations related to the commercial portion of revenue was $677 billion as of September 30, 2026 … We expect to recognize approximately 30% of both our total company remaining performance obligation revenue and commercial remaining performance obligation revenue over the next 12 months" | ✅ |
| Term: Fiscal 2027 | July 1, 2026 to June 30, 2027 | 10-Q · cover; Q1 release | "quarterly period ended September 30, 2026"; "first quarter of fiscal year 2027" | ✅ |
| Metric: name | "Azure revenue growth" | 10-Q · Item 2, Metrics table | Metric row "Azure revenue growth", defined as "Revenue from Azure, comprising consumption-based services …" | ✅ |
| Metric: value / headline | 48%, to $33.2 billion | 10-Q · Item 2, Reportable Segments; Note 16 | "Azure revenue increased $10.8 billion or 48% driven by demand for services across the platform"; "Azure $ 33,165 $ 22,384" | ✅ 33,165 ÷ 22,384 = 1.482 |
| Metric: units | Percent change from the same quarter a year earlier, as reported | 10-Q · Item 2; Q1 | Both give "increased 48%" with no constant-currency figure for Azure | ✅ |
| Metric: period | Q1 fiscal 2027, three months ended September 30, 2026 | 10-Q · cover | "For the Quarterly Period Ended September 30, 2026" | ✅ |
| Metric: what this number means | Growth in revenue, not profit; consumption-based revenue rises with usage, including GPU (AI) workloads | 10-Q · Item 2 metric definition | Definition above | ✅ The explanation is *editorial* |
| Metric: context | Microsoft Cloud gross margin percentage decreased to 66%, mix shift toward Azure, offset by margin improvements primarily in Azure | 10-Q · Item 2, Overview | "Microsoft Cloud gross margin percentage decreased to 66% driven by sales mix shift to Azure, offset in part by product-level margin improvements, primarily in Azure." | ✅ |
| Metric: why it matters | Azure about 36% of revenue | 10-Q · Note 16 | 33,165 ÷ 92,279 | ✅ Calculation: 35.9% |
| Metric: why it matters | Payoff from AI spending depends in part on customers using Azure for AI workloads | 10-Q · Item 1A | "The financial success of these investments depends on a number of uncertain factors, including customer demand … and continued customer use of Azure to build, train, deploy, and run AI workloads" | ✅ |
| What changed: date | Oct 28, 2026 | Q1 · dateline | "REDMOND, Wash. — October 28, 2026" | ✅ |
| What changed | Revenue +19% to $92.3 billion; diluted EPS +32% to $4.92 | Q1 · bullets | "Revenue was $92.3 billion and increased 19%"; "Diluted earnings per share was $4.92 and increased 32% on a GAAP basis" | ✅ |
| What changed | Microsoft Cloud revenue +30% to $63.9 billion | Q1 · CFO quote | "Microsoft Cloud revenue of $63.9 billion, with growth accelerating to 30%" | ✅ |
| What changed | Two segments, Agents and Infra and Devices and Consumer, after changes announced September 2026 | Q1 · segment table note; 10-Q · Note 1 | "reflects the fiscal year 2027 changes to our segments announced in September 2026"; "creating the Agents and Infra segment … and the Devices and Consumer segment" | ✅ |
| What changed: why look closer | Excluding OpenAI, EPS +18% to $4.89; a year earlier OpenAI losses reduced EPS by $0.41 | Q1 · bullets and Non-GAAP Definition | "$4.89 and increased 18% … on a non-GAAP basis"; "net losses from investments in OpenAI, which resulted in a decrease in net income and diluted earnings per share of $3.1 billion and $0.41" | ✅ The point that this makes the comparison look stronger is *editorial* |
| Risk: heading | "Our cloud and AI strategy requires substantial investments and depends on evolving customer demand, technological developments, competitive dynamics, and regulatory conditions, any of which could adversely affect our business, financial condition, and results of operations." | 10-Q · Part II, Item 1A, Strategic and Competitive Risks | Verbatim heading | ✅ |
| Risk | Building data centres, buying components, securing energy, at significant scale and on an accelerated timeline, ahead of fully developed revenue | 10-Q · Item 1A | "including building and expanding datacenters, acquiring necessary components, and securing energy resources. These investments are being made at significant scale and on an accelerated timeline … and are in advance of fully developed revenue streams" | ✅ |
| Risk | Revenue may not arrive when or at the level expected; customers could move AI work elsewhere | 10-Q · Item 1A | "The associated revenue may not be realized in the expected timeframes or at expected levels."; "Customers may reduce, delay, or shift AI workloads to competing platforms, on-premises or local deployments, or other alternatives." | ✅ |
| Next question | "Is Microsoft's reported capital spending growing faster than its cloud revenue?" | — | — | *Editorial*. Revised 2026-11-30 from "Is Microsoft's spending on data centres growing faster…": Microsoft doesn't report data-centre spending on its own |
| Next question: how to start | Additions to property and equipment are companywide and cover other facilities and computer systems as well as data centres, so they are a proxy | 10-Q · Item 2, Other Planned Uses of Capital | "Additions to property and equipment will continue, including new facilities, datacenters, and computer systems for research and development, sales and marketing, support, and administrative staff." | ✅ |
| Next question: how to start | Additions to property and equipment $39.4 billion vs $19.4 billion a year earlier | 10-Q · Cash Flows Statements | "Additions to property and equipment (39,367 ) (19,394 )" | ✅ "About double" = 2.03× |
| Next question: how to start | Microsoft Cloud revenue grew 30% | 10-Q · Item 2 | "Microsoft Cloud revenue increased 30% to $63.9 billion." | ✅ |
| Next question: how to start | Microsoft leases data centres; new finance leases are reported separately in Note 12 | 10-Q · Note 12 | "We have operating and finance leases for datacenters and related infrastructure"; "Right-of-use assets obtained in exchange for lease obligations: … Finance leases 5,192 9,147" (shown apart from the cash-flow line "Additions to property and equipment") | ✅ |
| Next question: publicly answerable? | Yes. Capital spending (cash flow statement), finance leases (Note 12) and Microsoft Cloud and Azure revenue (MD&A) are in every 10-Q | — | — | ✅ |
| Next question / concept | Research question, plus "How does Microsoft's free cash flow compare with its net income, and why might the gap widen while it is building data centres?" (concept: free cash flow) | — | — | *Editorial*, no figures. It can be answered from the 10-Q: "Net cash from operations", "Additions to property and equipment" and net income are all reported |
| Card one-liner (Explore) | Rents out computing power and AI infrastructure through Azure, and sells software such as Microsoft 365 and Windows | 10-Q · Note 16 | Azure, Microsoft 365 and Windows descriptions above | ✅ |

### Open gaps: MSFT

None. Every Microsoft figure and factual claim was found in the cited document.

Things to keep in mind:
- The card one-liner changed from "Sells software such as Windows and Office, and rents out computing power through its Azure cloud". Azure is now Microsoft's largest product line, and the filing describes Microsoft 365 rather than "Office".
- Microsoft's Q2 fiscal 2027 report (the December quarter) will replace the metric and the update.

---

## WMT: Walmart

**Reviewed:** 2026-11-30 (`lastReviewed` in `wmt.ts`)

### Documents

| ID | Document | URL | Published | How it was checked |
|---|---|---|---|---|
| 10-K | Walmart Inc. Form 10-K, fiscal year ended January 31, 2026 | https://www.sec.gov/Archives/edgar/data/104169/000010416926000055/wmt-20260131.htm | Filed 2026-03-13 (EDGAR submissions index) | Downloaded the full filing from EDGAR and searched the text directly |
| 10-Q | Walmart Inc. Form 10-Q, quarter ended October 31, 2026 | https://www.sec.gov/Archives/edgar/data/104169/000010416926000174/wmt-20261031.htm | Filed 2026-11-30 (EDGAR submissions index) | Downloaded the full filing from EDGAR and searched the text directly |
| Q3 | "Walmart reports third quarter results" (Exhibit 99.1 to Form 8-K) | https://www.sec.gov/Archives/edgar/data/104169/000010416926000168/earningsreleasefy27q3.htm | 2026-11-19 (dateline "BENTONVILLE, Ark., November 19, 2026") | Downloaded the exhibit from EDGAR and read it in full. Also read the earnings presentation filed with the same 8-K |

### Claims

| Field | Shown on the brief | Source · location | Supporting text (excerpt) | Result |
|---|---|---|---|---|
| How it makes money | "Everyday low prices": low prices every day rather than frequent promotions; tight cost control so savings are passed on | 10-K · Item 1, General | "EDLP is our pricing philosophy under which we price items at a low price every day so our customers trust that our prices will not change under frequent promotional activity. Everyday low cost ("EDLC") is our commitment to control expenses so our cost savings can be passed along to our customers." | ✅ |
| How it makes money | Walmart U.S. (stores and walmart.com) $483.0 billion in fiscal 2026 net sales, 68% | 10-K · Item 1, Walmart U.S. Segment | "operating under the "Walmart" and "Walmart Neighborhood Market" brands, as well as walmart.com … had net sales of $483.0 billion for fiscal 2026, representing 68% of our fiscal 2026 consolidated net sales" | ✅ |
| How it makes money | Sam's Club U.S. warehouse clubs $93.0 billion | 10-K · Item 1, Sam's Club U.S. Segment | "a membership-only warehouse club … had net sales of $93.0 billion for fiscal 2026" | ✅ |
| How it makes money | Other countries including Mexico, Canada, China and India about 19% | 10-K · Item 1A | "we operate retail and eCommerce businesses in Africa, Canada, Central America, Chile, China, India and Mexico. During fiscal 2026, our Walmart International operations generated approximately 19% of our consolidated net sales." | ✅ |
| How it makes money | Earns from memberships (Walmart+, Sam's Club), advertising sold to brands, services for marketplace sellers | 10-K · Item 1 | "Our Walmart+ membership offering …"; "advertising solutions for brands and online marketplace sellers, supply chain and fulfillment capabilities to online marketplace sellers" | ✅ |
| How it makes money | Membership and other income $2.1 billion last quarter, net sales $186.8 billion | 10-Q · statement of income | "Net sales $ 186,757 … Membership and other income 2,078" (three months ended October 31, 2026) | ✅ Rounded |
| How it makes money | Advertising recorded within sales or as a reduction in cost of goods | Q3 · footnote | "Our advertising business is recorded in either net sales or as a reduction to cost of sales, depending on the nature of the advertising arrangement." | ✅ |
| Term: Membership and other income | Membership fees plus rental income, recycling income, unused gift card balances | Q3 · Supplemental, footnote 2 | "Membership and other income includes membership fees and other items such as rental and tenant income, recycling income, gift card breakage income …" | ✅ "Breakage" is rendered as "unused gift card balances" |
| Term: Fiscal 2027 | Year ending January 31, 2027; Q3 is August–October 2026 | 10-K · Item 1; 10-Q · cover | "Our fiscal year ends on January 31 for our United States … operations"; "quarterly period ended October 31, 2026" | ✅ |
| Metric: name | "Comp sales (ex. fuel), Walmart U.S. (U.S. comparable sales results, Without Fuel)" | Q3 · Walmart U.S. table; Supplemental table | Row "Comp sales (ex. fuel)2 2.9%"; table "U.S. comparable sales results … Without Fuel … Walmart U.S. … 2.9%" | ✅ |
| Metric: value / headline | 2.9% | Q3 · same | "Walmart U.S. 3.4% 4.6% 2.9% 4.5% 0.5% 0.1%" (with fuel, without fuel, fuel impact; current and prior year) | ✅ |
| Metric: period | 13 weeks ended October 30, 2026 | Q3 · Supplemental table header; earnings presentation footnote | "13 Weeks Ended 10/30/2026"; "Comp sales for the 13-week period ended October 30, 2026 compared to the 13-week period ended October 31, 2025, and excludes fuel" | ✅ The comp period (retail calendar) ends a day before the fiscal quarter, which ends October 31 |
| Metric: units / what it means | Percent change in sales dollars at stores open at least 12 months, including eCommerce | Q3 · Supplemental | "Walmart's definition of comparable sales includes sales from stores and clubs open for the previous 12 months, including remodels, relocations, expansions and conversions, as well as eCommerce sales." | ✅ |
| Metric: context | Transactions +1.5%, average ticket +1.4%; prior year comp +4.5% | Q3 · Walmart U.S. table | "Transactions 1.5% 1.8%"; "Average ticket 1.4% 2.7%"; "Comp sales (ex. fuel)2 2.9% 4.5%" | ✅ |
| Metric: why it matters | Walmart U.S. 68% of fiscal 2026 net sales | 10-K · Item 1 | See above | ✅ |
| Metric: why it matters | Fuel excluded because it's volatile | Q3 · Supplemental | "without considering fuel, which is volatile and unpredictable" | ✅ |
| Metric: why it matters | Lower prices in health and wellness tied to "maximum fair price" regulation held back comp by about 0.7 points | Q3 · Walmart U.S. bullets | "~70 bps net headwind to comp sales in health & wellness from deflation related to maximum fair price regulation" | ✅ |
| What changed: date | Nov 19, 2026 | Q3 · dateline | "BENTONVILLE, Ark., November 19, 2026" | ✅ |
| What changed | Revenue +5.2% to $188.8 billion | Q3 · highlights | "Revenue of $188.8 billion, up 5.2%" | ✅ |
| What changed | Global eCommerce +17% (Walmart U.S. +23%); global advertising +25%; membership fee revenue +17% | Q3 · highlights | "Global eCommerce sales grew 17% … Walmart U.S. eCommerce grew 23%"; "Global advertising business2 up 25%"; "Membership fee revenue grew 17% globally" | ✅ |
| What changed | Raised outlook; net sales growth now 4.9% to 5.2% in constant currency | Q3 · paragraph 1 | "The Company raises its outlook for the fiscal year. Net sales for FY27 are expected to grow 4.9% to 5.2% … in constant currency" | ✅ |
| What changed: why look closer | Operating income +16.0% reported, +5.5% adjusted constant currency; international lapping a $0.7 billion PhonePe charge | Q3 · highlights; Walmart International bullets | "Operating income up $1.1 billion, or 16.0%; up 5.5% adjusted (cc)"; "Operating income growth affected by the lapping of a $0.7 billion share-based compensation charge at PhonePe" | ✅ The advice is *editorial* |
| Risk: heading | "Changes in tax and trade laws, regulations and interpretations could materially adversely affect our financial performance." | 10-K · Item 1A, Legal, Tax, Regulatory, Compliance, Reputational and Other Risks | Verbatim heading | ✅ 10-Q Part II Item 1A: "No material change in the risk factors discussed in such Form 10-K has occurred." |
| Risk | U.S. segments about 82% of net sales; significant portion of general merchandise made abroad | 10-K · same | "our Walmart U.S. and Sam's Club U.S. operating segments generated approximately 82% of our consolidated net sales. A significant portion of the general merchandise we sell in our U.S. stores and clubs is manufactured in other countries." | ✅ |
| Risk | Tariffs raised costs and selling prices in fiscal 2026; dynamic environment expected to continue; impact could be material | 10-K · same | "can impact, and have impacted, our business and profit margins, including through increases in the costs at which we purchase merchandise and the prices at which we sell such merchandise … We experienced the impacts noted above during fiscal 2026 as a result of incremental import tariffs. We expect the dynamic tariff environment to continue … which could be material." | ✅ |
| Next question | "When Walmart's profit grows faster than its sales, what does Walmart say is driving the change in its margins?" | — | — | *Editorial*. Revised 2026-11-30. The earlier version set three-month profit growth against nine-month refunds |
| Next question: how to start | Long-term goal: operating income growing faster than net sales | 10-Q · Item 2, Margin | "Our objective over the long-term is to achieve operating income leverage, which we define as growing operating income at a faster rate than net sales." | ✅ |
| Next question: how to start | (Context for the question) Higher-margin businesses such as advertising | 10-Q · Item 2, Margin | "we focus on our mix of businesses, including expanding our ecosystem in higher margin areas, such as digital advertising" | ✅ |
| Next question: how to start | Q3: Walmart U.S. operating income +9.0% on net sales +3.6%; tariff refunds about $0.1 billion | 10-Q · Note 6; Note 5; Q3 · Supplemental | "Walmart U.S. Net sales $ 124,969 $ 120,678 … Operating income $ 6,324 $ 5,803"; Supplemental: "3.6 %", "9.0 %"; "tariff refunds of approximately $0.1 billion and $3.0 billion for the three and nine months ended October 31, 2026" | ✅ Same period (three months) for profit growth and refunds |
| Next question: how to start | Q3 gross profit rate drivers: business and merchandise mix in Walmart U.S. and the timing of a Flipkart sales event | 10-Q · Item 2, Margin | "The increase for the three months ended October 31, 2026 was primarily driven by improved business mix and merchandise mix shifts in the Walmart U.S. segment, as well as the timing shift in Flipkart's The Big Billion Days ("BBD") sales event" | ✅ |
| Next question: how to start | Nine months: Walmart U.S. operating income +11.6% on net sales +3.8%; about $3.0 billion of refunds, mostly Walmart U.S., which also lifted the nine-month gross profit rate | 10-Q · Note 6; Note 5; Item 2, Margin; Q3 · Supplemental | "367,327 … 353,752"; "20,341 … 18,231"; Supplemental: "3.8 %", "11.6 %"; "the increase for the nine months ended October 31, 2026 also reflects tariff refunds, partially offset by price investments" | ✅ Same period (nine months) for profit growth and refunds |
| Next question: how to start | Advertising given only as growth rates, not dollars | Q3; 10-Q; 10-K | The release gives percentages only (25%, 37%, −15%, 36%). The 10-Q and 10-K mention advertising only qualitatively | ✅ Checked all three documents |
| Next question: publicly answerable? | Yes. Segment operating income, membership and other income (10-Q Note 6), gross profit rate drivers (10-Q MD&A) and tariff refunds (Note 5) are disclosed each quarter | — | — | ✅ |
| Next question / concept | "Walmart's operating margin is only a few percent of sales. Why does that make small changes in its costs or business mix matter so much to its profit?" (concept: operating margin) | 10-Q · Item 2, Margin | "Operating income 4.2 % 3.8 %" (percentage of net sales, Q3) | ✅ "A few percent" is supported. The rest is *editorial* |
| Card one-liner (Explore) | Runs Walmart stores, Sam's Club warehouse clubs and their websites, selling groceries and general merchandise at everyday low prices | 10-K · Item 1 | Segment descriptions and EDLP above | ✅ |

### Open gaps: WMT

None. Every Walmart figure and factual claim was found in the cited document.

Things to keep in mind:
- The comparable sales metric overlaps in kind with Costco's. That's deliberate (approved adjustment 1), and it will support comparisons later. Walmart discloses the transactions and ticket split every quarter, while Costco does so only in its annual report.
- Walmart's Q4 fiscal 2027 release and 10-K will replace the update, the metric and the risk.

---

## V: Visa

**Reviewed:** 2026-11-30 (`lastReviewed` in `v.ts`)

### Documents

| ID | Document | URL | Published | How it was checked |
|---|---|---|---|---|
| 10-K | Visa Inc. Form 10-K, fiscal year ended September 30, 2026 | https://www.sec.gov/Archives/edgar/data/1403161/000140316126000134/v-20260930.htm | Filed 2026-11-05 (EDGAR submissions index) | Downloaded the full filing from EDGAR and searched the text directly |
| Q4 | "Visa Reports Fiscal Fourth Quarter and Full-Year 2026 Results" (Exhibit 99.1 to Form 8-K) | https://www.sec.gov/Archives/edgar/data/1403161/000140316126000126/q42026earningsrelease.htm | 2026-10-27 (dateline "San Francisco, October 27, 2026") | Downloaded the exhibit from EDGAR and read it in full |

### Claims

| Field | Shown on the brief | Source · location | Supporting text (excerpt) | Result |
|---|---|---|---|---|
| How it makes money | Network connecting issuers with acquirers ("banks and processing firms that handle card payments for merchants") | 10-K · Item 1, Four-Party Model | "The seller presents the transaction data to an acquirer, usually a bank or third-party processing firm … Through VisaNet, the acquirer presents the transaction data to Visa, which in turn sends the transaction data to the issuer" | ✅ |
| How it makes money | Not a bank: doesn't issue cards, extend credit or set cardholder rates and fees | 10-K · Item 1 | "Visa is not a financial institution. We do not issue cards, extend credit or set rates and fees for account holders of Visa card products" | ✅ |
| How it makes money | Fees from financial institutions based on volume and transactions; service revenue ← payments volume; data processing ← processed transactions; international ← cross-border | 10-K · Note 1, Revenue recognition; Item 7 | "earns net revenue primarily from issuers and acquirers. Consideration is variable, based primarily on the amount and type of transactions and payments volume"; "Payments volume is the primary driver for our service revenue, and the number of processed transactions is the primary driver for our data processing revenue"; Q4: "Cross-border volume excluding transactions within Europe, which drives our international transaction revenue" | ✅ |
| How it makes money | Net revenue $45.9 billion in fiscal 2026 | 10-K · Item 7 | "Net revenue $ 45,903" | ✅ |
| How it makes money | Incentives (up-front payments, fee discounts, rebates, marketing support) of $18.3 billion, subtracted from gross revenue | 10-K · Item 1A; Item 7 | "up-front cash payments, fee discounts, rebates, performance-based incentives, marketing and other support payments"; "Client incentives (18,317)"; "net revenue is comprised principally of … service revenue, data processing revenue, international transaction revenue and other revenue, reduced by client incentives" | ✅ |
| Term: Interchange | Generally flows from merchant's bank to cardholder's bank; Visa sets default rates but generally doesn't receive it | 10-K · Item 1; Item 1A | "Generally, IRFs are paid by acquirers to issuers. We establish default IRFs"; "Although we generally do not receive IRF revenue directly" | ✅ |
| Term: Fiscal 2026 | Oct 1, 2025 to Sep 30, 2026 | 10-K · cover | "For the fiscal year ended September 30, 2026" | ✅ |
| Metric: name | "Payments Volume (YoY increase, volume in constant dollars)" | Q4 · Key Business Drivers | Table "Key Business Drivers YoY increase / (decrease), volume in constant dollars … Payments Volume 9% 9%" | ✅ |
| Metric: value / period | 9%, three months ended September 30, 2026 | Q4 · Financial Highlights | "Payments volume for the three months ended September 30, 2026 increased 9% over the prior year on a constant-dollar basis." | ✅ |
| Metric: what this number means | Dollar value of purchases on Visa-branded cards and products; the basis for service revenue, not revenue itself | 10-K · Item 7 | "Payments volume represents the aggregate dollar amount of purchases made with cards and other form factors carrying the Visa, Visa Electron, V PAY and Interlink brands"; "the primary driver for our service revenue" | ✅ |
| Metric: context | Processed transactions +10% to 74.2 billion; cross-border excluding intra-Europe +14% constant dollar | Q4 · Financial Highlights | "Total processed transactions … were 74.2 billion, a 10% increase"; "Cross-border volume excluding transactions within Europe … increased 14% on a constant-dollar basis" | ✅ |
| Metric: why it matters | Service revenue second-largest line; recognized on prior quarter's volume | 10-K · Item 7 table; Q4 | "Service revenue $ 19,918"; "Data processing revenue 23,374"; "International transaction revenue 15,251"; "Other revenue 5,677" (fiscal 2026, millions); "service revenue … is recognized based on payments volume in the prior quarter" | ✅ |
| What changed: date | Oct 27, 2026 | Q4 · dateline | "San Francisco, October 27, 2026" | ✅ |
| What changed | Fiscal 2026 net revenue +15% to record $45.9 billion; Q4 net revenue +13% to $12.1 billion; dividend raised 16% to $0.780 | Q4 · highlights and CEO quote | "Net revenue of $45.9B, an increase of 15%"; "record net revenue of $46 billion"; "Net revenue of $12.1B, an increase of 13%"; "increased Visa's quarterly cash dividend 16% to $0.780 per share" | ✅ |
| What changed: why look closer | GAAP EPS +22% vs non-GAAP +17%; MDL provision $469 million this quarter vs $899 million a year earlier (MDL and other legal matters); provisions in both fiscal years | Q4 · Fiscal Fourth Quarter Highlights and Full-Year | "$3.19 per share, an increase of … 22%"; "$3.48 per share, an increase of 13% and 17%"; "$469 million for a litigation provision associated with the interchange multidistrict litigation ("MDL") case"; "$899 million for a litigation provision associated with the MDL case and other legal matters"; full year: "$1.7 billion" (2026) and "$2.5 billion" (2025) | ✅ The advice is *editorial* |
| Risk: heading | "Increased scrutiny and regulation of fees, operating rules and related practices of the global payments industry, could harm our business." | 10-K · Item 1A, Regulatory Risks | Verbatim heading, including the comma | ✅ |
| Risk | U.S. caps debit interchange for large banks with further cuts proposed; CCCA reintroduced; EU caps | 10-K · same | "U.S. Federal Reserve regulations cap U.S. debit IRFs for large issuers … proposing further rate reductions"; "Congress has reintroduced the Credit Card Competition Act (CCCA), legislation requiring … large issuers to offer routing choices for credit transactions"; "EU's Interchange Fee Regulation caps consumer credit and debit IRFs" | ✅ |
| Risk | Lower interchange can make the network less attractive and steer spending elsewhere | 10-K · same | "Reduced IRFs may make our network less attractive to issuers and acquirers … steering sellers and consumers toward alternative payment methods" | ✅ |
| Next question | "Are the incentives Visa pays banks and other clients taking a growing share of its revenue before incentives?" | — | — | *Editorial*. Revised 2026-11-30 to compare incentives with revenue before incentives instead of with net revenue (which already has them subtracted) |
| Next question: how to start | Revenue before incentives (sum of the four revenue categories) $64.2 billion in fiscal 2026, up 15%; incentives $18.3 billion, up 16%, 28.5% of that total vs 28.3% in fiscal 2025 | 10-K · Item 7, components of net revenue | "Service revenue $ 19,918 $ 17,539"; "Data processing revenue 23,374 19,993"; "International transaction revenue 15,251 14,166"; "Other revenue 5,677 4,053"; "Client incentives (18,317) (15,751)"; "Net revenue $ 45,903 $ 40,000" | ✅ Calculation: 2026: 19,918 + 23,374 + 15,251 + 5,677 = 64,220; 64,220 − 18,317 = 45,903 (matches net revenue); 18,317 ÷ 64,220 = 28.5%. 2025: 17,539 + 19,993 + 14,166 + 4,053 = 55,751; 55,751 − 15,751 = 40,000 (matches); 15,751 ÷ 55,751 = 28.3%. Growth: 64,220 ÷ 55,751 = +15.2%; 18,317 ÷ 15,751 = +16.3%. "Revenue before incentives" is the brief's label: Visa says net revenue is these categories "reduced by client incentives" |
| Next question: how to start | Fiscal Q4: incentives 29.7% of revenue before incentives ($5.1 billion of $17.3 billion) | Q4 · Financial Summary | "Service revenue $ 5,255"; "Data processing revenue 6,245"; "International transaction revenue 4,115"; "Other revenue 1,647"; "Client incentives (5,123) 21 %"; "Net revenue $ 12,139" | ✅ Calculation: 5,255 + 6,245 + 4,115 + 1,647 = 17,262; 17,262 − 5,123 = 12,139 (matches); 5,123 ÷ 17,262 = 29.7%. The release has no prior-year Q4 amounts in millions, so the brief gives no Q4 year-over-year share |
| Next question: publicly answerable? | Yes. Gross revenue categories and client incentives with reasons are in MD&A of every 10-Q and 10-K | 10-K · Item 7 | "Client incentives increased in fiscal 2026 over the prior year primarily due to growth in payments volume." | ✅ |
| Next question / concept | "Why might a payments network become more valuable as more cardholders and merchants use it, and what could weaken that advantage?" (concept: network effects) | — | — | *Editorial*, no figures |
| Card one-liner (Explore) | Runs the Visa card network, earning fees when payments move between shoppers' banks and merchants' banks | 10-K · Item 1; Note 1 | Four-party model; "earns net revenue primarily from issuers and acquirers" | ✅ |

### Open gaps: V

None. Every Visa figure and factual claim was found in the cited document.

Things to keep in mind:
- The metric is the fiscal fourth-quarter figure. The full-year figure was also 9%.
- Visa's fiscal Q1 2027 release (the December quarter) will replace the metric and the update.

---

## MA: Mastercard

**Reviewed:** 2026-11-30 (`lastReviewed` in `ma.ts`)

### Documents

| ID | Document | URL | Published | How it was checked |
|---|---|---|---|---|
| 10-K | Mastercard Incorporated Form 10-K, fiscal year ended December 31, 2025 | https://www.sec.gov/Archives/edgar/data/1141391/000114139126000013/ma-20251231.htm | Filed 2026-02-11 (EDGAR submissions index) | Downloaded the full filing from EDGAR and searched the text directly |
| 10-Q | Mastercard Incorporated Form 10-Q, quarter ended September 30, 2026 | https://www.sec.gov/Archives/edgar/data/1141391/000114139126000124/ma-20260930.htm | Filed 2026-10-29 (EDGAR submissions index) | Downloaded the full filing from EDGAR and searched the text directly |
| Q3 | "Mastercard Incorporated Reports Third Quarter 2026 Financial Results" (Exhibit 99.1 to Form 8-K) | https://www.sec.gov/Archives/edgar/data/1141391/000114139126000122/ma09302026-exx991xearnings.htm | 2026-10-29 (dateline "Purchase, NY - October 29, 2026") | Downloaded the exhibit from EDGAR and read it in full |

### Claims

| Field | Shown on the brief | Source · location | Supporting text (excerpt) | Result |
|---|---|---|---|---|
| How it makes money | Network linking issuers with acquirers; doesn't issue cards, extend credit or set cardholder rates and fees | 10-K · Item 1, Payment Network Transactions | "issuer (the account holder's financial institution), merchant and acquirer (the merchant's financial institution). We do not issue cards, extend credit, determine or receive revenue from interest rates or other fees charged to account holders by issuers" | ✅ |
| How it makes money | Payment network $5.7 billion of $9.8 billion net revenue in Q3 2026 | 10-Q · Note 3 | "Payment network $ 5,749 … Value-added services and solutions 4,058 … Net revenue $ 9,807" | ✅ Rounded |
| How it makes money | Payment network fees based on dollars spent on Mastercard-branded cards and on switching | 10-K · Item 1, Revenue Sources | "revenue is primarily generated from charging fees to our customers based on GDV … on the cards that carry our brands and for providing switching and other network-related services" | ✅ |
| How it makes money | VAS $4.1 billion: security, data insights, consumer engagement, authentication, processing | 10-K · Item 1, Revenue Sources | "•Security solutions •Consumer acquisition and engagement services •Business and market insights •Digital and authentication solutions •Processing and gateway" | ✅ |
| How it makes money | Rebates and incentives $6.4 billion in Q3, up 18%; payment network revenue reported after them | 10-Q · Item 2, Net Revenue | "Net revenue from our payment network included $6,369 million of rebates and incentives provided to customers, which increased 18%" | ✅ |
| Term: Switching | Routing a payment between banks: authorizing, clearing, settling | 10-Q · Item 2, Key Metrics | "Switching activities include: ◦Authorization … ◦Clearing … ◦Settlement" | ✅ |
| Term: VAS | Security tools, data analytics, loyalty programs, payment processing | 10-K · Item 1 | Revenue Sources list above; "Issuer and merchant loyalty services" | ✅ |
| Term: Rebates and incentives | Under contract, often tied to cards issued or transactions | 10-K · Item 7, Critical Accounting Estimates (Revenue Recognition - Rebates and Incentives) | "We enter into business agreements with certain customers that provide for rebates and incentives when customers meet certain volume thresholds or other incentives tied to customer performance … forecasted transactions, card issuance and card conversion volumes"; "recorded within net revenue … over the contractual term" | ✅ |
| Metric: name | "Cross-border volume growth (local currency basis)" | 10-Q · Item 2 key drivers table; Q3 | "Cross-border volume growth 1 10% 11%" (USD, Local); Q3: "Cross-border volume growth of 11% on a local currency basis" | ✅ |
| Metric: value / period | 11%, three months ended September 30, 2026 | 10-Q · same | Key drivers table, three months ended September 30, 2026, USD and Local columns: "Cross-border volume growth 1 10% 11%" | ✅ The USD figure is 10% |
| Metric: what this number means | Spending where card country and merchant country differ; spending, not revenue | 10-Q · Key Metrics | "Cross-border assessments are charges based on activity related to cards that carry the Company's brands where the merchant country and the country of issuance are different. These assessments are primarily driven by the cross-border dollar volume" | ✅ |
| Metric: context | GDV +7%; cross-border assessments +16% to $3.8 billion, standard fees before rebates | 10-Q · Item 2 | "Mastercard-branded GDV growth 1 7% 7%"; "Cross-border assessments 3,841 3,313 16% 16%"; "Assessments represent agreed-upon standard pricing … Assessments do not represent our net revenue." | ✅ |
| Metric: why it matters | Cross-border growing faster than overall spending; second-largest assessment category | 10-Q · Item 2 | 11% vs 7%; "Domestic assessments $ 3,211 … Cross-border assessments 3,841 … Transaction processing assessments 4,781 … Other network assessments 285" | ✅ |
| Metric: why it matters | Economic slowdown could reduce domestic and cross-border spending | 10-K · Item 1A, Global Economic and Political Environment | "Consumers and businesses reducing spending, which could impact domestic and cross-border spend" | ✅ |
| What changed: date | Oct 29, 2026 | Q3 · dateline | "Purchase, NY - October 29, 2026" | ✅ |
| What changed | Net revenue +14% to $9.8 billion; diluted EPS +22% to $5.28 | Q3 · operating results table | "Net revenue $9.8 $8.6 14%"; "Diluted EPS $5.28 $4.34 22%" | ✅ |
| What changed | Payment network +11%; VAS +19% | Q3 · bullets | "Payment network net revenue increased 11%"; "Value-added services and solutions net revenue increased 19%" | ✅ |
| What changed | 3.8 billion Mastercard and Maestro-branded cards | Q3 · bullets | "As of September 30, 2026, the company's customers had issued 3.8 billion Mastercard and Maestro-branded cards." | ✅ |
| What changed: why look closer | Operating income +16%; tax rate 19.4% vs 21.5%, partly from higher discrete tax benefits | Q3 · table and bullets | "Operating income $5.9 $5.1 16%"; "The effective tax rate for the third quarter of 2026 was 19.4%, versus 21.5% … due to higher net discrete tax benefits and other tax impacts in 2026" | ✅ The advice is *editorial* |
| Risk: heading | "Disintermediation from stakeholders both within and outside of the payments value chain could harm our business." | 10-K · Item 1A, Competition and Technology | Verbatim heading | ✅ The 10-Q (Part II, Item 1A) refers back to the 2025 10-K risk factors |
| Risk | Merchants and processors may route directly between banks; account-based payment systems; fintechs and technology platforms; government national platforms | 10-K · same | "may try to eliminate our position as an intermediary … by switching transactions directly with issuers or processing transactions directly between issuers and acquirers"; "alternative capabilities, such as account-based payments"; "Fintechs and technology companies could develop platforms or networks that disintermediate us"; "governments may promote their own national or international payments platforms" | ✅ |
| Next question | "How has the share of Mastercard's net revenue that comes from value-added services changed, and what does Mastercard say is driving it?" | — | — | *Editorial*. Revised 2026-11-30 from "Is Mastercard becoming less dependent on its card network…", which the revenue mix can't establish |
| Next question: how to start | VAS 41.4% of net revenue in Q3 2026 ($4.1 billion of $9.8 billion), up from 39.8% a year earlier | 10-Q · Note 3 | "Payment network $ 5,749 $ 5,179"; "Value-added services and solutions 4,058 3,423"; "Net revenue $ 9,807 $ 8,602" | ✅ Calculation: 4,058 ÷ 9,807 = 41.4%; 3,423 ÷ 8,602 = 39.8% |
| Next question: how to start | Growth credited to key drivers, demand and pricing, without a split | 10-Q · Item 2 | "The increase was driven primarily by (1) growth in our underlying key drivers, (2) demand across several of our services and (3) pricing." The Drivers of Change table splits only operational, acquisitions and currency | ✅ |
| Next question: how to start | Key drivers are the same volume and transaction trends behind network revenue, so the mix alone doesn't show how independent the services are | Q3 · Key Business Drivers; net revenue bullets | Key drivers: "Gross dollar volume … Cross-border volume … Switched transactions"; "Value-added services and solutions net revenue increased 19% … driven primarily by our underlying key drivers, strong demand across several of our services, and pricing" | ✅ The conclusion about independence is *editorial*, based on these disclosures |
| Next question: publicly answerable? | Yes. Both revenue lines are in Note 3 of every 10-Q and 10-K. The limit (no pricing split) is stated on the brief | — | — | ✅ |
| Next question / concept | About 60 cents of operating income per dollar of net revenue; compare with Visa and Walmart (concept: operating margin) | Q3 · operating results table | "Operating margin 59.8%" | ✅ The comparison is *editorial*. Readers find Visa's and Walmart's margins in their filings |
| Card one-liner (Explore) | Runs a card network linking shoppers' and merchants' banks, and sells services such as security, data insights and processing | 10-K · Item 1 | Four-party model and Revenue Sources above | ✅ |

### Open gaps: MA

None. Every Mastercard figure and factual claim was found in the cited document.

Things to keep in mind:
- The risk comes from the 2025 10-K (filed February 2026). The Q3 10-Q doesn't update the risk factors; it points back to the 10-K. Mastercard's 2026 10-K will replace it.
- The card one-liner gained "and sells services such as security, data insights and processing", because value-added services are about 41% of net revenue.


---

## MCD: McDonald's

**Reviewed:** 2026-12-03 (`lastReviewed` in `mcd.ts`)

### Documents

| ID | Document | URL | Published | How it was checked |
|---|---|---|---|---|
| 10-K | McDonald's Corporation Form 10-K, fiscal year ended December 31, 2025 | https://www.sec.gov/Archives/edgar/data/63908/000006390826000035/mcd-20251231.htm | Filed 2026-02-24 (EDGAR submissions index) | Downloaded the full filing from EDGAR and searched the text directly |
| 10-Q | McDonald's Corporation Form 10-Q, quarter ended September 30, 2026 | https://www.sec.gov/Archives/edgar/data/63908/000006390826000083/mcd-20260930.htm | Filed 2026-11-06 (EDGAR submissions index) | Downloaded the full filing from EDGAR and searched the text directly. Used only to confirm that a 10-K statement is repeated quarterly; the brief doesn't cite it |
| Q3 | "McDonald's Reports Third Quarter 2026 Results" (Exhibit 99.1 to Form 8-K) | https://www.sec.gov/Archives/edgar/data/63908/000006390826000080/exhibit991-9302026.htm | 2026-11-04 (release dated "11/4/2026"; 8-K filed 2026-11-04) | Downloaded the exhibit from EDGAR and read it in full |

### Claims

| Field | Shown on the brief | Source · location | Supporting text (excerpt) | Result |
|---|---|---|---|---|
| Card one-liner (Explore) | Franchises about 95% of its more than 45,000 restaurants to independent owners and runs the rest itself | 10-K · Item 1, Description of the Business | "The Company franchises and owns and operates McDonald’s restaurants … Of the 45,356 McDonald's restaurants at year-end 2025, approximately 95% were franchised." | ✅ |
| Card hook (Explore) | Franchised restaurants brought in about 62% of 2025 revenue but about 90% of restaurant margin dollars | 10-K · Item 7, Revenues; Restaurant Margins | "Total … $ 16,548" (franchised revenues); "Total Revenues $ 26,885"; "Franchised margins represented approximately 90% of restaurant margin dollars." | ✅ Calculation: 16,548 ÷ 26,885 = 61.6% |
| Theme: How companies earn repeat revenue | Franchisees pay rent and royalties based on a percent of their sales, under agreements that generally run 20 years | 10-K · Item 1, Description of the Business; Conventional Franchise | "Conventional franchisees contribute to the Company’s revenue, primarily through the payment of rent and royalties based upon a percent of sales, with specified minimum rent payments"; "These fees … are stipulated in franchise/license agreements that generally have 20-year terms." | ✅ Meets the rule: long-term contracts that are a material source of revenue ($16.5B of $26.9B) |
| How it makes money | Primarily a franchisor; 45,356 restaurants, about 95% franchised | 10-K · Item 1 | "The Company is primarily a franchisor"; "Of the 45,356 McDonald's restaurants at year-end 2025, approximately 95% were franchised." | ✅ |
| How it makes money | Franchisees pay for equipment, signs, seating and décor and run restaurants day to day; McDonald's generally owns or leases the land and building | 10-K · Item 1, Conventional Franchise; Item 1A | "the Company generally owns or secures a long-term lease on the land and building for the restaurant location and the franchisee pays for equipment, signs, seating and décor"; "Our franchisees manage their businesses independently and therefore are responsible for the day-to-day operation of their restaurants." | ✅ |
| How it makes money | Rent and royalties based on a percent of sales, with minimum rent, under agreements that generally run 20 years | 10-K · Item 1; Item 7, Revenues | "Revenues from conventional franchised restaurants include rent and royalties based on a percent of sales with minimum rent payments, and initial fees"; "generally have 20-year terms" | ✅ |
| How it makes money | Franchise fees $16.5 billion of $26.9 billion revenue in 2025 | 10-K · Item 7, Revenues table | "Total $ 16,548" (Franchised revenues); "Total Revenues $ 26,885" | ✅ Rounded |
| How it makes money | Franchisees' sales aren't McDonald's revenue but are the base for its fees | 10-K · Item 7 | "Franchised sales are not recorded as revenues by the Company, but are the basis on which the Company calculates and records franchised revenues" | ✅ |
| How it makes money | Company-operated sales $9.7 billion in 2025 | 10-K · Item 7, Revenues table | "Company-owned and operated sales: … Total $ 9,690"; "Total Other revenues $ 647" | ✅ "Most of the rest": 9,690 of the remaining 10,337 |
| How it makes money | Company-run restaurants carry food, paper and labor costs; franchising produced about 90% of restaurant margin dollars | 10-K · Item 7, Restaurant Margins | "Company-owned and operated restaurant margins are measured as sales … less costs for food & paper, payroll & employee benefits and occupancy & other operating expenses"; "Franchised margins represented approximately 90% of restaurant margin dollars." | ✅ |
| Term: Restaurant margin | Definitions for franchised and company-run restaurants | 10-K · Item 7, Restaurant Margins | "Franchised restaurant margins are measured as revenues from franchised restaurants less franchised restaurant occupancy costs. Franchised restaurant occupancy costs include lease expense and depreciation" | ✅ |
| Metric: name | "Systemwide sales increase (Total Company)" | Q3 · highlights | "Systemwide sales increased 4% (4% in constant currencies)." | ✅ "(Total Company)" is the row label in the 10-Q Systemwide sales table |
| Metric: value / headline | 4%, to more than $38 billion | Q3 · highlights | "Global Systemwide sales* increased 4% to over $38 billion for the quarter" | ✅ |
| Metric: period | Three months ended September 30, 2026 | Q3 · dateline paragraph | "results for the third quarter ended September 30, 2026" | ✅ |
| Metric: units | Percent change from a year earlier; also 4% excluding currency | Q3 · highlights | "increased 4% (4% in constant currencies)" | ✅ |
| Metric: what this number means | Sales at every McDonald's, franchised or not; not revenue but the base for rent and royalties | Q3 · definitions | "Systemwide sales include sales at all restaurants, whether owned and operated by the Company or by franchisees … While franchised sales are not recorded as revenues by the Company … these sales are the basis on which the Company calculates and records franchised revenues" | ✅ |
| Metric: context | Global comparable sales +1.5%; U.S. −0.2%; comparable sales count restaurants open at least 13 months and exclude currency | Q3 · Comparable sales table; definitions | "Global comparable sales increased 1.5%: •U.S. decreased 0.2%"; "in operation at least thirteen months … Comparable sales exclude the impact of currency translation" | ✅ |
| Metric: why it matters | Franchised revenue is calculated from franchisees' sales; newer restaurants are in Systemwide sales but not comparable sales | Q3 · definitions | Definitions above | ✅ Facts checked; "drives most of McDonald's revenue" follows from franchised revenue being 62% of 2025 revenue (10-K). The interpretation is *editorial* |
| What changed: date | Nov 4, 2026 | Q3 · header | "11/4/2026" | ✅ |
| What changed | Revenue +1% to $7.2 billion; operating income +7%; diluted EPS +10% to $3.51; franchised revenue +3%; company-run sales −3% | Q3 · key metrics; statement of income | "Revenues $ 7,157 … 7,078 … 1 %"; "Operating income 3,595 … 3,357 … 7"; "Earnings per share-diluted $ 3.51 … $ 3.18 … 10 %"; "Revenues from franchised restaurants $ 4,487 $ 4,363 … 3 %"; "Sales by Company-owned and operated restaurants 2,480 2,563 (83) (3)" | ✅ |
| What changed: why look closer | Growth driven mainly by higher Other operating income and franchised margins; Other operating income $139 million vs $37 million | Q3 · key metrics; statement of income | "results … were primarily driven by higher Other operating income and higher sales-driven Franchised margins"; "Other operating (income) expense, net (139) (37)" | ✅ The advice is *editorial* |
| Risk: heading | "Our franchise business model presents a number of risks." | 10-K · Item 1A, Operations | Verbatim heading | ✅ Repeated unchanged in the Q3 10-Q risk factors |
| Risk | Franchised revenue depends on franchisees growing sales; worse trends could hurt results, possibly materially; relies on franchisees to invest, which depends on financing | 10-K · Item 1A | "The revenues we realize from franchised restaurants are largely dependent on the ability of our franchisees to grow their sales … If franchisee sales trends worsen … our financial results could be negatively affected, which may be material"; "dependent in large part on the availability to them of funding at reasonable interest rates" | ✅ |
| Next question | "How much of McDonald's restaurant margin comes from franchisees' rent and royalties rather than its own restaurants, and is that share changing?" | — | — | *Editorial* |
| Next question: how to start | 2025 franchised margins $13.9 billion, company-operated $1.4 billion; about 90%; about 84 and 15 cents per revenue dollar | 10-K · Item 7, Restaurant Margins | "Franchised: … Total $ 13,930"; "Company-owned and operated: … Total $ 1,422" | ✅ Calculations: 13,930 ÷ 16,548 = 84.2%; 1,422 ÷ 9,690 = 14.7% |
| Next question: how to start | The ~90% share is repeated quarterly; inflationary cost pressures at U.S. company-run restaurants | 10-K · Item 7; 10-Q · Item 2 | 10-K: "Company-owned and operated margins reflected the impact of ongoing inflationary cost pressures in the U.S."; 10-Q: "Franchised margins represented approximately 90% of restaurant margin dollars." | ✅ |
| Next question: publicly answerable? | Yes. The restaurant margins table and its explanations are in every 10-K and 10-Q MD&A | — | — | ✅ |
| Next question / concept | Operating margin 46.1% in 2025 (concept: operating margin) | 10-K · Item 7, 2025 Financial Performance | "Operating margin, defined as operating income as a percent of total revenues, increased from 45.2% in 2024 to 46.1% in 2025." | ✅ The comparison is *editorial* |

### Open gaps: MCD

None. Every McDonald's figure and factual claim was found in the cited document.

Things to keep in mind:
- The metric and update come from the Q3 2026 release. McDonald's fourth-quarter release (early 2027) and 2026 10-K will replace them.

---

## ISRG: Intuitive Surgical

**Reviewed:** 2026-12-03 (`lastReviewed` in `isrg.ts`)

### Documents

| ID | Document | URL | Published | How it was checked |
|---|---|---|---|---|
| 10-K | Intuitive Surgical, Inc. Form 10-K, fiscal year ended December 31, 2025 | https://www.sec.gov/Archives/edgar/data/1035267/000103526726000010/isrg-20251231.htm | Filed 2026-02-03 (EDGAR submissions index) | Downloaded the full filing from EDGAR and searched the text directly |
| Q3 | "Intuitive Announces Third Quarter Earnings" (Exhibit 99.1 to Form 8-K) | https://www.sec.gov/Archives/edgar/data/1035267/000103526726000067/q326ex-991earningsrelease.htm | 2026-10-20 (dateline "SUNNYVALE, CALIF., October 20, 2026") | Downloaded the exhibit from EDGAR and read it in full |

The Q3 10-Q (filed 2026-10-21) was downloaded too. It gives the da Vinci price range as $0.6–3.1 million; the brief uses the 10-K's $0.7–3.1 million because the paragraph cites the 10-K.

### Claims

| Field | Shown on the brief | Source · location | Supporting text (excerpt) | Result |
|---|---|---|---|---|
| Card one-liner (Explore) | Makes the da Vinci surgical robot and the Ion lung-biopsy system, and sells hospitals the instruments and service to keep using them | 10-K · Item 1; Item 7, Revenue | "the Ion endoluminal system … for which the first cleared indication is minimally invasive biopsies in the lung"; instruments and accessories and service revenue lines | ✅ |
| Card hook (Explore) | About 3.2 million da Vinci procedures in 2025, about 18% more than 2024 | 10-K · Item 7, procedures table | "Total Procedures 3,153 … 2,683 … 18 %" (thousands) | ✅ Rounded |
| Theme: How companies earn repeat revenue | Instruments wear out or expire; service and leases; recurring revenue 84% of 2025 revenue | 10-K · Item 7, Revenue; Recurring Revenue | "Our instruments and accessories have limited lives and will either expire or wear out as they are used in surgery, at which point they need to be replaced"; "Recurring revenue represents the revenue recognized from instruments and accessories, service, and operating lease arrangements"; "% of Total revenue 84%" | ✅ Meets the rule: a consumable and service contracts as a material source of revenue |
| How it makes money | Da Vinci for minimally invasive operations such as hernia repair, gallbladder removal and prostate cancer surgery; Ion first cleared for lung biopsies | 10-K · Item 1; Item 7 | "da Vinci surgical systems, which are designed to enable a wide range of surgical procedures … using a minimally invasive approach"; procedure examples "cholecystectomy, hernia repair"; "In the U.S., da Vinci is the standard of care for the surgical treatment of prostate cancer" | ✅ "Gallbladder removal" is the plain name for cholecystectomy |
| How it makes money | Da Vinci generally sells for $0.7–3.1 million; hospitals can lease | 10-K · Item 7, Revenue | "The da Vinci surgical system generally sells for between $0.7 million and $3.1 million (generally inclusive of one year of service)"; "fixed-payment or usage-based operating lease arrangements" | ✅ |
| How it makes money | Roughly $900–3,700 of instruments and accessories revenue per procedure | 10-K · Item 7, Revenue | "We generally earn between $900 and $3,700 of instruments and accessories revenue per surgical procedure performed" | ✅ |
| How it makes money | Recurring revenue $8.5 billion, 84% of $10.1 billion; remaining $1.6 billion mostly up-front system sales | 10-K · Item 7, Revenue; Recurring Revenue | "Total recurring revenue $ 8,465.3"; "Total revenue $ 10,064.7"; "We recognize up-front revenue from the placement of da Vinci surgical systems through sales or sales-type lease arrangements" | ✅ Calculation: 10,064.7 − 8,465.3 = 1,599.4. Systems revenue ($2,473.7M) includes $874M of operating lease revenue, which is counted as recurring |
| Term: Operating lease | Some leases charge by use | 10-K · Item 7 | "variable lease revenue related to usage-based arrangements" | ✅ |
| Metric: name | "Worldwide procedures (da Vinci and Ion combined), growth" | Q3 · Q3 Highlights | "Worldwide procedures (da Vinci and Ion combined) grew approximately 15% compared with the third quarter of 2025." | ✅ |
| Metric: value / period | About 15%, quarter ended September 30, 2026 | Q3 · Q3 Highlights; dateline | Same; "the quarter ended September 30, 2026" | ✅ |
| Metric: context | Da Vinci about 14%; Ion about 31% | Q3 · Q3 Highlights | "Da Vinci procedures grew approximately 14%, and Ion procedures grew approximately 31%." | ✅ |
| Metric: what this number means | Counts procedures, not revenue; each uses instruments and accessories | 10-K · Item 7 | "Instruments and accessories are also used with our Ion endoluminal system"; limited-life excerpt above | ✅ The explanation is *editorial* |
| Metric: why it matters | I&A revenue +18% to $1.80 billion, primarily from procedure growth; 2026 outlook 14–15% da Vinci procedure growth | Q3 · Q3 Financial Summary; 2026 Financial Outlook | "instruments and accessories revenue increased by 18% to $1.80 billion … primarily driven by approximately 14% growth in da Vinci procedure volume and approximately 31% growth in Ion procedure volume"; "Worldwide da Vinci procedure growth of approximately 14% to 15% in 2026" | ✅ |
| What changed: date | Oct 20, 2026 | Q3 · dateline | "SUNNYVALE, CALIF., October 20, 2026" | ✅ |
| What changed | Revenue +22% to $3.05 billion; 546 da Vinci placements vs 427; GAAP EPS $1.49 vs $1.95 | Q3 · Q3 Highlights | "Third quarter 2026 revenue of $3.05 billion increased 22%"; "The Company placed 546 da Vinci surgical systems, compared with 427"; "$523 million, or $1.49 per diluted share, compared with $704 million, or $1.95 per diluted share" | ✅ |
| What changed: why look closer | $450 million antitrust settlement charge, $0.99 per share after tax, subject to court approval; non-GAAP EPS $3.00 vs $2.40; agreed injunctive relief | Q3 · Q3 Highlights; Q3 Financial Summary | "included a pre-tax charge of $450 million in connection with the settlement of previously disclosed antitrust class action litigation … $347 million, net of tax, or $0.99 per diluted share"; "$3.00 per diluted share, compared with … $2.40"; "a one-time payment of $450 million and mutually agreed injunctive relief … subject to preliminary and final Court approval" | ✅ The advice is *editorial*. Without the charge, GAAP EPS would have been above the prior year (1.49 + 0.99 = 2.48 vs 1.95) |
| Risk: heading | "Our commercial landscape is highly competitive, and customers may choose our competitors’ products or services or may not accept robotic-assisted medical procedures, which could result in reduced revenue and loss of customers." | 10-K · Item 1A, Risks Relating to Our Business | Verbatim heading | ✅ The filing prints the heading in all capitals; the brief shows it in sentence case with the wording unchanged |
| Risk | Competes with open and laparoscopic surgery, drugs and other treatments; robotic competitors including Johnson & Johnson and Medtronic; China; weight-loss drugs reduced bariatric procedures; third-party service providers | 10-K · Item 1A | "competitive treatment options include open surgery, conventional MIS (laparoscopy), drug therapies"; list includes "Johnson & Johnson … Medtronic plc"; "we expect increasing competition within China"; "The availability and effectiveness of weight loss drugs have reduced the number of bariatric procedures performed, including those … using our da Vinci surgical system"; "third-party service providers … may emerge and compete with us on price or offerings" | ✅ |
| Next question | "Is Intuitive's instruments-and-accessories revenue growing faster or slower than the number of procedures, and why?" | — | — | *Editorial* |
| Next question: how to start | 2025: I&A +19%, da Vinci procedures ~18%, Ion ~51%, unfavorable mix as a partial offset; Q3 2026: I&A +18% vs ~14% and ~31% | 10-K · Item 7, Product Revenue; Q3 | "Instruments and accessories revenue increased by 19% … primarily driven by approximately 18% higher da Vinci procedure volume, approximately 51% higher Ion procedure volume … partially offset by an unfavorable procedure mix"; Q3 excerpt above | ✅ |
| Next question: publicly answerable? | Yes. Each release gives procedure growth and I&A revenue; the 10-K explains revenue per procedure | — | — | ✅ |
| Next question / concept | 291 of 546 placements under operating leases (concept: revenue recognition for sales vs. leases) | Q3 · Q3 Financial Summary; 10-K · Item 7 | "The third quarter 2026 da Vinci surgical system placements included 291 systems placed under operating lease arrangements"; up-front vs over-time recognition excerpt above | ✅ |

### Open gaps: ISRG

None. Every Intuitive Surgical figure and factual claim was found in the cited document.

Things to keep in mind:
- The antitrust settlement still needs court approval. Intuitive's fourth-quarter release (January 2027) and 2026 10-K will replace the update and the metric.

---

## ADP: ADP (Automatic Data Processing)

**Reviewed:** 2026-12-03 (`lastReviewed` in `adp.ts`)

### Documents

| ID | Document | URL | Published | How it was checked |
|---|---|---|---|---|
| 10-K | Automatic Data Processing, Inc. Form 10-K, fiscal year ended June 30, 2026 | https://www.sec.gov/Archives/edgar/data/8670/000000867026000030/adp-20260630.htm | Filed 2026-08-05 (EDGAR submissions index) | Downloaded the full filing from EDGAR and searched the text directly |
| 10-Q | Automatic Data Processing, Inc. Form 10-Q, quarter ended September 30, 2026 | https://www.sec.gov/Archives/edgar/data/8670/000000867026000044/adp-20260930.htm | Filed 2026-10-30 (EDGAR submissions index) | Downloaded the full filing from EDGAR and searched the text directly |
| Q1 | "ADP Reports First Quarter Fiscal 2027 Results" (Exhibit 99 to Form 8-K) | https://www.sec.gov/Archives/edgar/data/8670/000000867026000033/q1fy27exhibit99.htm | 2026-10-28 (dateline "ROSELAND, N.J. – October 28, 2026") | Downloaded the exhibit from EDGAR and read it in full |

### Claims

| Field | Shown on the brief | Source · location | Supporting text (excerpt) | Result |
|---|---|---|---|---|
| Card one-liner (Explore) | Payroll, payroll-tax filing and HR services for more than 1.1 million employers; pays about one in six U.S. workers | 10-K · Item 1 | "We provide services to more than 1.1 million clients"; "We pay approximately 26 million (approximately 1 out of every 6) workers in the United States"; "we prepare and file federal, state and local payroll tax returns" | ✅ |
| Card hook (Explore) | Holds clients' payroll and tax money, about $40 billion on average in fiscal 2026, and earns interest | 10-K · Item 7, Total Revenues | "an increase in our average client funds balances of 7.4% to $40.4 billion in fiscal 2026"; "interest on funds held for clients of $1,354.8 million" | ✅ |
| Theme: Businesses behind other businesses | Paying clients are employers, from one-person businesses to large enterprises; no client above 2% of revenue | 10-K · Item 1, Reportable Segments; Clients and Client Contracts | "serves clients ranging from single-employee small businesses to large enterprises"; "no single client or group of affiliated clients accounted for revenues in excess of 2% of our annual consolidated revenues" | ✅ Meets the rule: revenue comes from client fees and from interest on client funds, and the clients are employers |
| Theme: How companies earn repeat revenue | Long-term relationships give recurring revenue; Employer Services clients stay about 13 years | 10-K · Item 1, Clients and Client Contracts | "Our business is typically characterized by long-term client relationships that result in recurring revenue … our client retention is estimated at approximately 13 years in Employer Services" | ✅ A distinct reason from the other membership (who pays vs. how often) |
| How it makes money | Paychecks, pay statements, U.S. payroll tax filing; benefits, time, HR and recruiting tools; 1.1 million clients; 26 million U.S. workers | 10-K · Item 1, Payroll Services; Products and Solutions | "including the preparation of employee paychecks, pay statements"; Benefits Administration, Workforce Management (time and attendance), Human Resources Management and Talent Management (applicant tracking) headings | ✅ |
| How it makes money | Fees, often a fixed fee per transaction such as per employee paid | 10-K · Note 1, Revenue Recognition | "Revenues are primarily attributable to fees for providing services (e.g., Employer Services' payroll processing fees) … The Company enters into agreements for a fixed fee per transaction (e.g., number of payees)." | ✅ |
| How it makes money | PEO co-employs workers and provides benefits and workers' compensation; PEO revenue $7.1 billion of $21.9 billion, including $4.6 billion of zero-margin pass-throughs | 10-K · Item 1, Reportable Segments; Item 7, PEO Services | "comprehensive employee benefits, and a risk management, safety, and workers’ compensation program as part of a co-employment arrangement"; "PEO revenues (A) 7,115.8"; "TOTAL REVENUES 21,947.4"; "Less: PEO zero-margin benefits pass-throughs 4,607.3" | ✅ Rounded |
| How it makes money | Interest on client funds $1.35 billion in fiscal 2026, about 6% of revenue | 10-K · Item 7 | "Total revenues for fiscal 2026 include interest on funds held for clients of $1,354.8 million" | ✅ Calculation: 1,354.8 ÷ 21,947.4 = 6.2% |
| Term: Fiscal 2026 | Year ended June 30, 2026 | 10-K · cover | "For the fiscal year ended June 30, 2026" | ✅ |
| Metric: name / definition | "United States pays per control": approximate growth in employees on clients' processed U.S. payrolls, same-store basis, subset of Employer Services clients | 10-Q · Item 2, Executive Overview | "Our United States pays per control metric, which represents the approximate growth in the number of employees on ADP clients' processed payrolls in the United States when measured on a same-store-sales basis for a subset of Employer Services clients ranging from small to large businesses, grew 2% for the three months ended September 30, 2026" | ✅ |
| Metric: value / period | 2%, three months ended September 30, 2026 | 10-Q · Item 2 | Same | ✅ |
| Metric: what this number means | Hiring at existing clients; many clients are charged per employee paid | 10-K · Note 1 | "fixed fee per transaction (e.g., number of payees)" | ✅ The explanation is *editorial* |
| Metric: why it matters | Listed as a reason Employer Services revenue rose, alongside new business, retention, pricing and client funds interest | 10-Q · Item 2, Employer Services | "Employer Services' revenues increased … due to new business started from new business bookings, strong client retention, an increase in pricing, an increase in interest earned on funds held for clients of $42.1 million, and an increase in our pays per control … of 2%." | ✅ The point about the job market is *editorial*, consistent with the 10-K risk on employment levels |
| What changed: date | Oct 28, 2026 | Q1 · dateline | "ROSELAND, N.J. – October 28, 2026" | ✅ |
| What changed | Revenue +6% to $5.5 billion; diluted EPS +14% to $2.83; raised guidance; revenue growth about 6% | Q1 · highlights; Fiscal 2027 Outlook | "Revenues increased 6% compared to last year's first quarter to $5.5 billion"; "Diluted earnings per share ("EPS") increased 14% to $2.83"; "Raising full year guidance for revenue and adjusted diluted EPS growth"; "Revenue growth of about 6%" | ✅ |
| What changed: why look closer | Client funds interest +15% to $329 million; balances +6%; yield 3.6%; outlook $1.59–1.61 billion based on futures and yield curves | Q1 · Interest on Funds Held for Clients; Client Funds outlook | "Interest on funds held for clients increased 15% to $329 million"; "Average client funds balances increased 6% to $36.9 billion"; "increased 30 basis points to 3.6%"; "The interest assumptions in our outlook are based on Fed Funds futures contracts and various forward yield curves"; "Interest on funds held for clients of $1.59 to $1.61 billion" | ✅ The advice is *editorial* |
| Risk: heading | "Political, economic and social factors may materially adversely affect our business and financial results" | 10-K · Item 1A, Business and Industry Risks | Verbatim heading (no closing period in the filing) | ✅ 10-Q Part II, Item 1A: "There have been no material changes in our risk factors" |
| Risk | Slowdown, employment levels (including AI), interest rates or inflation could hurt; clients may cut spending or renegotiate; shrinking client funds could force sales with losses and less interest income | 10-K · Item 1A | "A slowdown in the economy or other negative changes, including in employment levels (as a result of AI or otherwise), the level of interest rates or the level of inflation, may have a negative impact on our businesses"; "Clients may react to worsening conditions by reducing their spending on HCM services or renegotiating their contracts"; "When there is a reduction in employment levels … A sale of such available-for-sale securities may result in the recognition of losses and reduce the interest income earned on funds held for clients" | ✅ |
| Next question | "How much of ADP's growth comes from interest on clients' funds, and how would lower interest rates change it?" | — | — | *Editorial* |
| Next question: how to start | Fiscal 2026: $1.35 billion of $21.9 billion; +$166 million; balances +7.4% to $40.4 billion; rate 3.4%; 25 bp ≈ $21 million pre-tax over 12 months | 10-K · Item 7; Item 7A | "an increase in interest on funds held for clients of $165.7 million"; "average interest rate earned to 3.4% in fiscal 2026"; "A hypothetical change in both short-term interest rates … and intermediate-term interest rates of 25 basis points … would result in approximately an $21.0 million impact to earnings before income taxes over the ensuing twelve-month period" | ✅ |
| Next question: publicly answerable? | Yes. Each release reports client funds interest, balances and yield; the 10-K gives rate sensitivity | — | — | ✅ |
| Next question / concept | Interest on money held before paying it out (concept: float) | — | — | *Editorial*, no figures |

### Open gaps: ADP

None. Every ADP figure and factual claim was found in the cited document.

Things to keep in mind:
- ADP's fiscal year ends June 30. Its second-quarter fiscal 2027 release (late January 2027) will replace the update; the metric comes from the Q1 10-Q.

---

## Explore cards and themes: Phase 1 companies

**Reviewed:** 2026-12-03. Each card hook and theme membership for the six Phase 1 companies restates or computes from a document already listed in that company's section above. The Mastercard 2025 10-K, the Microsoft 10-Q and the Visa 10-K were downloaded again from EDGAR on 2026-12-03 to check the membership excerpts.

| Company · field | Shown on Explore | Source · location | Supporting text (excerpt) | Result |
|---|---|---|---|---|
| AAPL · Card hook | Services about a quarter of fiscal 2026 net sales, about 40% of gross margin | 10-K · Item 7 (logged under AAPL) | "Services (1) 123,301"; "Total net sales $ 478,834"; "Services 93,943"; "Total gross margin $ 233,602" | ✅ 25.7% and 40.2% |
| AAPL · Themes | None at launch | — | — | — |
| MSFT · Card hook | Additions to property and equipment about doubled, to $39.4 billion in the latest quarter | 10-Q · Cash Flows Statements (logged under MSFT) | "Additions to property and equipment (39,367 ) (19,394 )" | ✅ 2.03× |
| MSFT · Theme: Businesses behind other businesses | Microsoft Cloud, counted as commercial revenue (Azure, Microsoft 365 for organisations, industry software such as Dynamics 365), $63.9 billion, 69% of quarterly revenue | 10-Q · Item 2, Overview and Metrics; Note 16 | "Our Microsoft Cloud revenue, which includes Azure, Microsoft 365 commercial cloud, and Industry solutions cloud, was $63.9 billion"; "Commercial portion of revenue (comprising Azure, Microsoft 365 commercial cloud, Server products, Microsoft 365 commercial products, Industry solutions, and Frontier and support services)"; Industry solutions cloud includes "Dynamics 365"; "Total $ 92,279" | ✅ 63.9 ÷ 92.279 = 69.2%. Meets the rule ("most revenue from businesses or other organisations"). Azure being the largest product line alone wouldn't establish this, so the reason uses the commercial share instead |
| MSFT · Theme: How companies earn repeat revenue | Organisations and households subscribe to Microsoft 365; $677 billion of commercial contracted revenue, about 30% within 12 months | 10-Q · Note 16; Item 2; Note 11 | "Microsoft 365 commercial subscriptions and services … and Microsoft 365 consumer cloud"; "Microsoft 365 consumer subscriber growth of 7%"; "related to the commercial portion of revenue was $677 billion … We expect to recognize approximately 30% … over the next 12 months" | ✅ Meets the rule (subscriptions and long-term contracts). A distinct reason from the membership above |
| COST · Card hook | Much lower gross margins than most retailers; membership format integral to profitability | 10-K · Item 1; Item 7 (logged under COST) | "operate profitably at significantly lower gross margins … than most other retailers"; "The membership format is integral to our business and profitability." | ✅ |
| COST · Theme: How companies earn repeat revenue | Yearly fee, $65 in the U.S.; 92.3% renewal | 10-K · Item 1 (logged under COST) | "Our annual fee for memberships is $65 in the U.S."; "Our member renewal rate was 92.3% in the U.S. and Canada" | ✅ Meets the rule (membership; fees $5.9B and "integral" to profitability) |
| WMT · Card hook | Goal of growing operating income faster than sales, partly by expanding higher-margin businesses such as digital advertising | 10-Q · Item 2, Margin (logged under WMT) | "Our objective over the long-term is to achieve operating income leverage, which we define as growing operating income at a faster rate than net sales"; "expanding our ecosystem in higher margin areas, such as digital advertising" | ✅ |
| WMT · Themes | None at launch | — | — | — |
| MA · Card hook | Value-added services 41% of net revenue in Q3 2026, up from 40% | 10-Q · Note 3 (logged under MA) | "Value-added services and solutions 4,058 3,423"; "Net revenue $ 9,807 $ 8,602" | ✅ 41.4% and 39.8% |
| MA · Theme: Businesses behind other businesses | Network fees, 59% of 2025 net revenue, charged to issuers, acquirers and other market participants, not cardholders | 10-K · Note 3; Item 1 | "Revenue from the Company’s payment network is primarily generated by charging fees to customers (issuers, acquirers and other market participants)"; "Payment network $ 19,476"; "Net revenue $ 32,791"; "We do not issue cards, extend credit, determine or receive revenue from interest rates or other fees charged to account holders by issuers" | ✅ 19,476 ÷ 32,791 = 59.4%. Meets the rule |
| V · Card hook | $18.3 billion of client incentives in fiscal 2026, subtracted before reporting revenue | 10-K · Item 7 (logged under V) | "Client incentives (18,317)"; "net revenue is comprised principally of … reduced by client incentives" | ✅ |
| V · Theme: Businesses behind other businesses | Revenue primarily from banks that issue cards and serve merchants, not shoppers | 10-K · Note 1, Revenue recognition | "The Company delivers its payments network services primarily to issuers and acquirers … and earns net revenue primarily from issuers and acquirers." | ✅ Meets the rule |

---

## Explore ideas: examples and "how it fits" labels

**Reviewed:** 2026-12-03. Each idea tile shows one example sentence before anyone clicks, and each idea page labels how every member fits. The examples restate facts already logged above. The labels are short *editorial* summaries of the membership reasons logged above; they add no new facts.

### Idea examples

| Idea | Example shown on Explore | Source · location | Supporting text (excerpt) | Result |
|---|---|---|---|---|
| Repeat revenue | 84% of Intuitive Surgical's 2025 revenue came from instruments, service and leases rather than from selling its surgical robots. | ISRG 10-K · Item 7, Revenue; Recurring Revenue (logged under ISRG) | "Recurring revenue represents the revenue recognized from instruments and accessories, service, and operating lease arrangements"; "% of Total revenue 84%"; "We recognize up-front revenue from the placement of da Vinci surgical systems through sales or sales-type lease arrangements" | ✅ The remaining 16% ($1.6B) is up-front system revenue |
| Behind other businesses | Visa earns its revenue mainly from banks, the ones that issue its cards and the ones that serve merchants, not from the shoppers who use the cards. | Visa 10-K · Note 1, Revenue recognition (logged under V) | "The Company delivers its payments network services primarily to issuers and acquirers … and earns net revenue primarily from issuers and acquirers." | ✅ |

### How each company fits (labels)

| Idea | Company | Label | Summarizes the logged reason |
|---|---|---|---|
| Repeat revenue | Costco | Membership fees | $65 yearly fee; 92.3% renewal (COST) |
| Repeat revenue | Intuitive Surgical | Supplies for every procedure | Instruments wear out or expire and must be replaced; recurring revenue 84% (ISRG) |
| Repeat revenue | McDonald's | Franchise rent and royalties | Rent and royalties based on a percent of franchisees' sales, 20-year agreements (MCD) |
| Repeat revenue | Microsoft | Subscriptions and contracts | Microsoft 365 subscriptions; $677B commercial contracted revenue (MSFT) |
| Repeat revenue | ADP | Clients that stay for years | Long-term client relationships; about 13-year Employer Services retention (ADP) |
| Behind other businesses | Mastercard | Paid by banks | Network fees charged to issuers, acquirers and other market participants (MA) |
| Behind other businesses | Visa | Paid by banks | Revenue primarily from issuers and acquirers (V) |
| Behind other businesses | ADP | Paid by employers | Clients are employers; no client above 2% of revenue (ADP) |
| Behind other businesses | Microsoft | Paid by organisations using its cloud | Microsoft Cloud, counted as commercial revenue, 69% of quarterly revenue (MSFT) |

Visa and Mastercard share a label because they're paid the same way. The idea page says so, rather than inventing a difference.

## Brokerage demo: the featured pair

`src/data/demo.ts` features Costco and Intuitive Surgical side by side on the mock brokerage's Discover screen. Each side shows the company's logged "Repeat revenue" membership reason and source (see the COST and ISRG sections). One sentence is added:

| Shown in the demo | Basis | Result |
|---|---|---|
| "A warehouse store and a surgical-robot maker look unrelated, but both keep getting paid after the first sale: Costco's members pay a yearly fee to keep shopping, and hospitals keep buying Intuitive's instruments, which wear out or expire, for each procedure." | Restates the two logged membership reasons: Costco's yearly fee and 92.3% renewal; Intuitive's instruments that "will either expire or wear out as they are used in surgery, at which point they need to be replaced" | *Editorial*. Adds no new figures |

## Filing refresh replay (ISRG)

The replay in `candidates/ISRG/` is a prototype and isn't published. Its evidence records hold the exact excerpts, and verification re-checks them against the stored copies in `fixtures/sec/ISRG/` (Q2 2026 release, accession 0001035267-26-000047; Q3 2026 release, accession 0001035267-26-000067; Company Facts from the Q3 10-Q, accession 0001035267-26-000071). The Q3 figures match the ISRG claims logged above. See `docs/filing-refresh.md`.
