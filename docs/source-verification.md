# Source verification log

Each figure and factual claim shown on a brief is checked against the primary source cited next to it. A row passes only if the document supports **the specific claim, the figure, and the period** as worded on the brief. Anything that fails or can't be reached ships as `unavailable` in `src/data/companies/` and is listed under **Open gaps**.

Interpretive sentences ("why it matters", "why look closer", the next question) are editorial. They are marked *editorial* below, and the facts they rely on are checked.

**How documents were retrieved (AAPL, MSFT, WMT, V, MA, reviewed 2026-11-30).** Filing lists came from EDGAR's `data.sec.gov/submissions` API. Each 10-K, 10-Q and earnings-release exhibit was downloaded from `www.sec.gov/Archives` (SEC asks for a declared User-Agent, which the repo owner supplied locally), converted to text, and searched directly. Earnings releases are cited by their EDGAR Exhibit 99.1 copy, the release exactly as the company furnished it to the SEC. Investor-relations pages often block automated fetches, and the EDGAR copy is the same document. Publication dates are the release dateline or the EDGAR filing date, and they're separate from each brief's `lastReviewed`.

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

