<p align="center">
  <img src="website/public/img/logo.png" alt="CertSherpa logo" width="120" />
</p>

# Awesome CertSherpa

> Community-driven IT certification prep — curated resources, original practice questions, and an anti-dump pledge stitched into every card.

[![Deploy to GitHub Pages](https://github.com/ThanhNguyxnOrg/awesome-cert-sherpa/actions/workflows/deploy.yml/badge.svg)](https://github.com/ThanhNguyxnOrg/awesome-cert-sherpa/actions/workflows/deploy.yml)
[![CI](https://github.com/ThanhNguyxnOrg/awesome-cert-sherpa/actions/workflows/ci.yml/badge.svg)](https://github.com/ThanhNguyxnOrg/awesome-cert-sherpa/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Questions](https://img.shields.io/badge/Questions-1%2C792%2B-0e5a8a)](https://thanhnguyxnorg.github.io/awesome-cert-sherpa/practice)
[![Certifications](https://img.shields.io/badge/Certifications-21-2b6e5a)](https://thanhnguyxnorg.github.io/awesome-cert-sherpa/practice)
[![Code of Conduct](https://img.shields.io/badge/Code%20of%20Conduct-Contributor%20Covenant-e07a2f)](CODE_OF_CONDUCT.md)

CertSherpa is the field journal for climbing IT certifications — a hand-curated awesome list paired with a practice engine that never ships exam dumps. Questions are independently written and aligned to published exam-domain themes; explicit task-level objective IDs are tracked where available, and legacy banks remain in the alignment audit queue.

> **Tagline:** *Study smarter, summit higher.* 🏔️

## ✨ Highlights

- **1,792 original practice questions** across 21 certifications
- **481 curated resources** across 7 categories
- **Strict anti-dump policy** — no leaked or NDA-violating material, ever
- **Vendor-neutral coverage** — AWS, Azure, GCP, CompTIA, Cisco, Kubernetes, Linux, HashiCorp, ISC2, PMI
- **Topographic field-journal UI** — paper, ink, and altimeter chips instead of generic SaaS gradients
- **100% open source, free, and ad-free**

## 🎯 Covered Certifications

| Domain | Certifications | Bank size |
|---|---|---|
| Cloud | AWS SAA (120) · SAP-C03 (15) · SAP-C02 (retired, 120) · DVA-C03 (16) · CloudOps SOA-C03 (12) · AZ-900 (120) · AZ-104 (130) · GCP ACE (112) | 645 |
| Security | CompTIA Security+ (SY0-701 / SY0-801) · CISSP (2024 / 2027) | 252 |
| Networking | CCNA 200-301 (v1.1 / v2.0) · Network+ | 245 |
| DevOps | CKA · Terraform Associate (004) | 265 |
| Linux | LPIC-1 | 100 |
| Data & AI | AWS AI Practitioner (AIF-C01) · Data Engineer (DEA-C01) · GenAI Developer (AIP-C01) · ML Engineer (MLA-C01 / ME1-C02 beta) · Oracle Agentic AI Foundations · AWS MLS-C01 (legacy) | 175 |
| PM & ITSM | PMP (2026) | 110 |

> **Retired exam banks:** AWS Certified Machine Learning – Specialty (MLS-C01) ended on March 31, 2026, and AWS Solutions Architect – Professional (SAP-C02) ended on November 16, 2026. Their original questions remain historical study material; SAP-C03 is the current AWS professional-architect bank.
>
> **Exam transitions:** PMP's 2026 blueprint is live; CCNA 200-301 v2.0 begins February 3, 2027; the revised CISSP outline begins April 15, 2027. AWS Machine Learning Engineer Associate is transitioning from MLA-C01 to its updated ME1-C02 beta (the guide pages use MLA-C02 in the title). Bank metadata records current/upcoming versions and verification dates. See [the content refresh playbook](docs/CONTENT_REFRESH_PLAYBOOK.md).
>
> **Active version transitions:** AWS Developer Associate DVA-C03 and Security+ SY0-801 are current since December 1 and November 17, 2026. AWS CloudOps Associate, Data Engineer Associate, and Generative AI Developer Professional now have dedicated banks. Security+ SY0-701 remains available in English through June 11, 2027. Separate question banks are maintained for DVA-C03, SY0-801, CCNA v2.0, and CISSP 2027 so questions are not mixed across exam outlines.

## Coverage and freshness note

The question bank is version-separated and domain-aligned, but a passing schema check does not prove complete task-level coverage of an issuer blueprint. Some legacy questions carry topic tags without explicit `objectiveIds`; the validator reports this gap rather than treating topic tags as full objective coverage. Resource timestamps are also monitored separately from a verified live-link check.

## ⚡ Quickstart

```bash
git clone https://github.com/ThanhNguyxnOrg/awesome-cert-sherpa.git
cd awesome-cert-sherpa
pnpm install

# Vite dev server at http://localhost:5173/awesome-cert-sherpa/
pnpm dev

# Validate the question bank against bank/schema.json
pnpm validate:bank

# Production build (static, deploys to GitHub Pages)
pnpm build

# Serve the production build locally
pnpm serve
```

Site URL: <https://thanhnguyxnorg.github.io/awesome-cert-sherpa/>

## 🧱 Project Structure

```text
awesome-cert-sherpa/
├── website/          # Vite SPA — pages, components, styles
│   ├── src/app/components/   # The visual system (compass, peaks, paper buttons)
│   ├── src/app/pages/        # Basecamp, Practice, Resources, Field Journal
├── content/          # Curated resource YAML + source registry
├── docs/             # Data freshness and exam-version maintenance playbook
├── bank/             # Question bank YAML (schema-validated)
├── tools/            # Validator + bank build pipeline (TypeScript)
├── .github/          # Issue templates + Actions workflows
└── pnpm-workspace.yaml
```

## 🛠️ Stack

- Node.js 20+ · pnpm workspaces
- TypeScript end-to-end
- Vite 8 · React 19 · React Router 7
- Tailwind CSS v4 (PostCSS, scoped to the website workspace)
- Framer Motion (`motion`) for choreographed transitions
- YAML + JSON Schema (Ajv validation)
- GitHub Actions for validation and Pages deploy

## 🎨 Design system — *Topographic Expedition*

The site borrows from a Himalayan field journal:

- **Palette:** Daybreak Glacier (light) / Aurora Bivouac (dark)
- **Type:** Fraunces (display, italic) · Inter (body) · JetBrains Mono (data)
- **Signature elements:** topographic contour SVG, altimeter chips, trail-rope progress bar, ink-stamped verdicts, paper-tinted journal cards

Design tokens live in [`website/src/styles/theme.css`](website/src/styles/theme.css) as CSS custom properties used by the React application and Tailwind v4.

## 🗺️ Roadmap

| Phase | Status | Description |
|---|---|---|
| 1 — Scaffold | ✅ | React + Vite portal, Pages config, category structure |
| 2 — Content | ✅ | 1,792 practice questions, 481 curated resources |
| 3 — Community | ✅ | Issue/PR templates, Discussions, contribution workflow |
| 4 — Practice Engine | ✅ | Picker → Quiz → Summit log with localStorage stats |
| 5 — Visual rebuild | ✅ | Topographic Expedition design system |
| 6 — Platform hardening | ✅ | CI validation + automated Pages deploy |
| 7 — Grow | 🚧 | Community voting, verified badges, multilingual |

## 🛡️ Anti-Dump Policy

> **CertSherpa never hosts, links to, or sells exam dumps, leaked questions, or NDA-violating material.**

- **No exam dumps** — real exam questions are forbidden.
- **No NDA violations** — verbatim exam content is removed within 48 hours.
- **Practice questions only** — independently written; objective/domain alignment is documented, with legacy task-level mappings still under audit.
- **Report violations:** [open an issue](https://github.com/ThanhNguyxnOrg/awesome-cert-sherpa/issues/new/choose) and maintainers will triage within 48 hours.

## 🤝 Contributing

Contributions are welcome — resources, questions, docs, fixes, and tooling.

- Start here: [CONTRIBUTING.md](CONTRIBUTING.md)
- Security reports: [SECURITY.md](SECURITY.md)
- Governance and review model: [GOVERNANCE.md](GOVERNANCE.md)
- Code of conduct: [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)

## 🔗 Links

- Repository: <https://github.com/ThanhNguyxnOrg/awesome-cert-sherpa>
- Live site: <https://thanhnguyxnorg.github.io/awesome-cert-sherpa/>
- Discussions: <https://github.com/ThanhNguyxnOrg/awesome-cert-sherpa/discussions>

## 📄 License

[MIT](LICENSE) © Awesome CertSherpa contributors.
