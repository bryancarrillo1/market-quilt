import type { RefreshRecord } from "../refresh/types";

/**
 * Filing refreshes that a person has approved for publication. Empty: the
 * Intuitive Surgical replay (`npm run refresh:replay`) writes its candidates
 * to candidates/ISRG and never touches the published catalog.
 *
 * To publish one, import its candidate, verification and approval JSON here as
 * a `RefreshRecord`. `applyApprovedRefreshes` applies it only if the approval
 * names the candidate's exact revision and verification passed for that same
 * revision; otherwise the brief keeps its last approved content and review
 * date. The result still goes through the publishing gate in catalog.ts.
 */
export const APPROVED_REFRESHES: RefreshRecord[] = [];
