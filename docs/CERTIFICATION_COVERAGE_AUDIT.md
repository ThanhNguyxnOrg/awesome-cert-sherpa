# Certification coverage audit — December 21, 2026

This audit separates **bank validity**, **domain-level metadata**, and **task-level blueprint coverage**. They are not interchangeable.

## Snapshot

- Question banks: **26**
- Practice questions: **1,792**
- Unique question IDs: **1,792**
- Validation errors: **0**
- Questions with an explicit `objectiveIds` field: **150 / 1,792 (8.4%)**
- Questions with a *verified task-level objective mapping*: **not yet measured**. Current IDs use bank-domain identifiers such as `DVA-C03-D1`; they identify an exam domain, not an individual task statement.

A schema pass confirms structural correctness, uniqueness, choice-index validity, duplicate-choice checks, answer-position distribution, and domain-weight totals. It does **not** prove that each published task statement is represented or that a question tests the task at the intended depth.

## Per-bank mapping inventory

“Explicit IDs” below means the count of questions carrying an `objectiveIds` value at audit time. For newly refreshed banks those identifiers are domain-level groupings, not task-level objective IDs.

| Bank | Questions | Explicit IDs | Current interpretation |
|---|---:|---:|---|
| AWS CloudOps SOA-C03 | 12 | 12 | Domain-level only |
| AWS Developer DVA-C03 | 16 | 16 | Domain-level only |
| AWS Solutions Architect Associate SAA-C03 | 120 | 0 | Legacy tags; no explicit IDs |
| AWS Solutions Architect Professional SAP-C03 | 15 | 15 | Domain-level only |
| AWS Solutions Architect Professional SAP-C02 (retired) | 120 | 0 | Historical tags; no explicit IDs |
| Azure Administrator AZ-104 | 130 | 0 | Legacy tags; no explicit IDs |
| Azure Fundamentals AZ-900 | 120 | 0 | Legacy tags; no explicit IDs |
| Google Associate Cloud Engineer | 112 | 12 | 12 questions mapped to the 2026 guide's four domains; 100 legacy questions unmapped |
| AWS AI Practitioner AIF-C01 | 12 | 0 | Legacy tags; no explicit IDs |
| AWS Data Engineer DEA-C01 | 12 | 12 | Domain-level only |
| AWS Generative AI Developer AIP-C01 | 12 | 12 | Domain-level only |
| AWS Machine Learning Engineer MLA-C01 | 12 | 12 | Domain-level only |
| AWS Machine Learning Engineer updated beta ME1-C02 | 12 | 12 | Domain-level only |
| AWS Machine Learning Specialty MLS-C01 (retired) | 100 | 0 | Historical tags; no explicit IDs |
| Oracle Agentic AI Foundations | 15 | 0 | Legacy tags; no explicit IDs |
| Certified Kubernetes Administrator | 130 | 0 | Legacy tags; no explicit IDs |
| Terraform Associate 004 | 135 | 0 | Legacy tags; no explicit IDs |
| LPIC-1 | 100 | 0 | Legacy tags; no explicit IDs |
| CCNA 200-301 v2.0 | 15 | 15 | Domain-level only |
| CCNA 200-301 v1.1 | 130 | 0 | Legacy tags; no explicit IDs |
| CompTIA Network+ N10-009 | 100 | 0 | Legacy tags; no explicit IDs |
| PMP 2026 | 110 | 0 | Legacy tags; no explicit IDs |
| CISSP 2027 outline | 17 | 17 | Domain-level only |
| CISSP 2024 outline | 100 | 0 | Legacy tags; no explicit IDs |
| CompTIA Security+ SY0-801 | 15 | 15 | Domain-level only |
| CompTIA Security+ SY0-701 | 120 | 0 | Legacy tags; no explicit IDs |
| **Total** | **1,792** | **150** | **8.4% domain-ID presence** |

## What “complete coverage” still requires

For every current and announced exam version:

1. Capture the issuer's actual domain and task statements, including version, language, effective date, and source URL.
2. Create stable task-level identifiers that point to those exact published statements. Do not derive fake IDs from topic names or invent vendor numbering.
3. Map each question to one or more task-level IDs only after reviewing the stem, choices, answer, and explanation.
4. Build a coverage matrix showing questions per task, tasks with no questions, overrepresented tasks, and transition-only tasks.
5. Review question quality separately: correctness, plausible distractors, ambiguity, explanation accuracy, and whether the task is tested at the expected cognitive level.
6. Treat retired banks as historical study sets; do not use them to inflate coverage for a current blueprint.

## Priority order

1. Finish task-level mapping for newly introduced/updated blueprints first: SOA-C03, DVA-C03, SAP-C03, DEA-C01, AIP-C01, MLA-C01/ME1-C02 beta, GCP ACE 2026, SY0-801, CCNA v2.0, and CISSP 2027.
2. Audit legacy high-volume banks next: SAA-C03, AZ-104, AZ-900, CKA, Terraform 004, CCNA v1.1, Network+ N10-009, PMP, CISSP 2024, and SY0-701.
3. Keep historical SAP-C02 and MLS-C01 clearly labelled and separately scoped.

## Freshness and evidence boundaries

The question bank's explicit-ID coverage is separate from the resource freshness backlog. On December 21, 2026, **420 of 481 resources** have a `last_verified` timestamp older than 180 days. This is a timestamp warning, not proof that the URL is broken. The validator checks URL syntax and within-file duplicate URLs; it does **not** make live HTTP availability or content-equivalence claims.

Last audited: **2026-12-21**.
