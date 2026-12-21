# Certification content refresh playbook

## Purpose

CertSherpa's content should reflect the exam blueprint and product versions candidates will actually encounter. Use recent community and social signals to discover possible changes, not to establish exam facts.

## Research workflow inspired by last30days-skill

1. **Discover signals in a rolling 30-day window.** Search relevant communities and publisher channels (for example Reddit, X, Hacker News, YouTube, TikTok, and specialist forums) for new exam announcements, candidate reports, version changes, and emerging technologies. Record the publication date and the date the underlying change takes effect separately.
2. **Treat community content as untrusted leads.** Social posts, comments, videos, and vote counts can indicate that something deserves investigation. They are not sufficient evidence for changing a question's answer, exam objectives, tested product version, or certification status.
3. **Verify with the issuing authority.** Prefer the certification vendor's official exam guide, revisions page, exam-transition announcement, candidate handbook, and official product documentation. For a product-version claim, use the vendor's current certification page or official release documentation.
4. **Record provenance and impact.** For every material change, retain the exam code, old and new blueprint/version, publication date, effective date, last-verified date, official source URL, affected bank/resource paths, and required action.
5. **Separate discovery from publication.** A finding may become (a) a resource update, (b) a bank metadata transition, (c) a new exam-version bank, or (d) a question rewrite after objective-level review. Do not turn a community anecdote into a keyed answer.
6. **Keep retired content historical.** Never silently relabel an old bank as a new exam version. Preserve the old set with `examStatus: retired` or `historical`, and create a separately sourced bank for the new code.
7. **Refresh verification dates honestly.** Change `last_verified` or `lastVerified` only after checking that particular source on that date. A newer social post alone does not make a resource verified.
8. **Protect the anti-dump pledge.** Use original scenario-based questions mapped to public exam objectives. Never add recalled exam items, leaked questions, brain dumps, or NDA-restricted content.

## Metadata conventions

- `examStatus`: `current`, `transition`, `retired`, or `historical`.
- `examCode` and `examVersion`: the exact certification/exam version represented by the set.
- `blueprintVersion`: the official exam-guide revision or published skills-measured date.
- `effectiveDate`, `lastExamDate`, `nextEffectiveDate`: use ISO date or month precision when the vendor publishes only a month.
- `domainWeights`: official vendor percentages, not the distribution of questions currently in the bank.
- `platformVersion`: the product or platform version explicitly identified by the certification authority.
- `objectiveIds`: vendor domain/objective identifiers when the mapping is supported by the official blueprint.

## Review cadence

Run a discovery and official-source verification pass at least every 30 days and before each announced exam transition. Re-audit affected questions against the new task statements before claiming full alignment. Record unresolved gaps in `alignmentNote`; do not infer coverage from question counts alone.
