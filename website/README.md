# Website

CertSherpa's website is a **React 19 + TypeScript + Vite 8** single-page application. It is managed from the repository root with the pnpm workspace.

## Local Development

Run commands from repository root:

```bash
pnpm install
pnpm dev
```

Vite serves the app at `http://localhost:5173/awesome-cert-sherpa/` by default.

## Build

```bash
pnpm build
```

The root build first generates the question-bank and resource JSON, then builds the website into `website/build/`.

## Validation and typecheck

```bash
pnpm validate
pnpm typecheck
```

## Preview Production Build

```bash
pnpm serve
```

## Deployment

GitHub Actions deploys the Vite static build to GitHub Pages through `.github/workflows/deploy.yml` on pushes to `main`.
