# Resource freshness backlog — December 21, 2026

This is a timestamp audit of `content/resources/*.yml`, not a claim that every listed URL is broken. A `last_verified` value older than 180 days means the record needs a fresh publisher-page check before its date is updated.

## Snapshot

- Total resources after the December 21 additions: **481**.
- Entries older than 180 days: **420**.
- Newly checked entries added in this refresh: **21**.
- Oldest common verification date in the stale set: **2026-02-14** (310 days old on December 21, 2026).

| Category | Stale | Total | Oldest date |
|---|---:|---:|---|
| Cloud | 71 | 93 | 2026-02-14 |
| Security | 65 | 73 | 2026-02-14 |
| Networking | 46 | 55 | 2026-02-14 |
| DevOps | 71 | 77 | 2026-02-14 |
| Linux | 45 | 45 | 2026-02-14 |
| Data & AI | 76 | 90 | 2026-02-14 |
| PM & ITSM | 46 | 48 | 2026-02-14 |
| **Total** | **420** | **481** | |

## How to clear the backlog

For each entry:

1. Open the exact URL and confirm it resolves to the named resource. Do not treat a redirect or generic vendor home page as proof that the exam guide is current.
2. Confirm the publisher, exam code/version, relevant language, and effective date where applicable.
3. For exam guides, compare the listed domains/tasks and revision history with the bank metadata.
4. Replace retired or superseded resources with a current issuer source while retaining historical references where useful.
5. Update `last_verified` only after the check is complete. Record the reason in `notes` when a source has changed.

The resource validator now reports records older than 180 days as warnings. This is intentional: timestamps are not silently refreshed and a stale record is not assumed to be a broken link. The current validator still checks required fields, duplicate URLs within a category, URL syntax, and real calendar dates; it does not yet make a live HTTP availability or content-equivalence claim.

## Current priority order

1. **Linux** — all 45 entries are stale.
2. **Cloud and DevOps** — 142 stale entries combined; prioritize active AWS/Azure/GCP exam references and Kubernetes/Terraform resources.
3. **Security and Networking** — 111 stale entries combined; prioritize Security+, CISSP, CCNA, and Network+ issuer material.
4. **Data & AI and PM & ITSM** — 122 stale entries combined; prioritize AWS ML/Data/GenAI and the 2026 PMP exam materials.

Last audited: **2026-12-21**.
