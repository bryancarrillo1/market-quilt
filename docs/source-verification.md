# Source verification log

Each figure and factual claim shown on a brief is checked against the primary source cited next to it. A row passes only if the document supports **the specific claim, the figure, and the period** as worded on the brief. Anything that fails or can't be reached ships as `unavailable` in `src/data/companies.ts` and is listed under **Open gaps**.

Interpretive sentences ("why it matters", "why look closer", the next question) are editorial. They are marked *editorial* below, and the facts they rely on are checked.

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

## AAPL, MSFT, WMT, MA, V

Not started. Their briefs show "Not yet verified: Brief in progress" for every field until they're sourced and logged here.
