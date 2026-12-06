import "server-only";
import { applyApprovedRefreshes } from "../../refresh/apply";
import { APPROVED_REFRESHES } from "../refreshes";
import type { Company } from "../types";
import { adp } from "./adp";
import { apple } from "./aapl";
import { costco } from "./cost";
import { intuitiveSurgical } from "./isrg";
import { mastercard } from "./ma";
import { mcdonalds } from "./mcd";
import { microsoft } from "./msft";
import { visa } from "./v";
import { walmart } from "./wmt";

/**
 * Editorial snapshot. Each company's brief lives in its own module in this
 * folder, written by hand from company investor-relations releases and SEC
 * filings. They do not update on their own. See README.md for how to update
 * them and docs/source-verification.md for the claim-by-claim verification log.
 *
 * Server-only: briefs never ship to the browser. Client components get
 * `CompanySummary` objects from `src/data/catalog.ts` instead.
 */

/** The briefs as written and reviewed by hand. */
const editorialCompanies: Company[] = [
  apple,
  microsoft,
  costco,
  walmart,
  mastercard,
  visa,
  mcdonalds,
  intuitiveSurgical,
  adp,
];

/** The briefs with any approved filing refreshes applied (none yet). */
export const companies: Company[] = applyApprovedRefreshes(editorialCompanies, APPROVED_REFRESHES);

export { BRIEF_FIELDS, isBriefReady } from "../ready";
