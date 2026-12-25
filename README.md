# Kardan Customs

Kardan Customs is a bilingual Persian/English website built with Next.js 16, React 19, TypeScript, Tailwind CSS 4, and next-intl.

> This project follows the repository guidance in `AGENTS.md`. Next.js APIs and conventions should be checked against the installed version before making framework-level changes.

## Development

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Then open `http://localhost:3000`.

## Quality checks

Run ESLint:

```bash
npm run lint
```

Create a production build:

```bash
npm run build
```

Start the production server for the smoke checks after a successful build:

```bash
npm run start -- --hostname 127.0.0.1 --port 3100
```

From another terminal, run:

```bash
npm run test:smoke
```

The GitHub workflow checks dependencies, lint, build output, and both languages.

## Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- next-intl for `fa` / `en` localization
- next-themes for theme support
- Lucide React for icons

## Project structure

```text
src/
├── app/                 # Next.js App Router and localized routes
├── components/          # Shared UI and page sections
├── i18n/                # Routing and request configuration
├── lib/                 # Site configuration, fonts, blog data, utilities
└── styles/              # Theme and typography styles

messages/                # Persian and English translations
public/                  # Static assets
```

## Internationalization

The application currently supports:

- `fa` — Persian (default)
- `en` — English

Localized pages live under `src/app/[locale]` and translations are stored in `messages/`.

## Environment variables

Copy `.env.example` to `.env.local` as needed. Set the environment before building with the values for that deployment.

- Use `NEXT_PUBLIC_SITE_URL` for the canonical HTTPS origin. A local HTTP origin is supported for development. The public Vercel hostname is the default and redirects to a configured official hostname in Vercel production.
- Contact channels appear when configured. Use international phone numbers, an official Bale link if applicable, and confirmed office coordinates for a map link. A newsletter link appears when `KARDAN_NEWSLETTER_URL` is set.
- Set `KARDAN_CONTACT_ENABLED=1` after configuring a Turnstile widget for the deployment hostname, a verified sender and destination in Resend, and an Upstash Redis REST endpoint and token. The form uses the Turnstile action `contact`. Production submissions must originate from the canonical site. Approved Vercel preview hosts are accepted in preview deployments. The Redis limiter uses temporary counters and an additional per-IP limit on Vercel. When delivery is disabled or its configuration is incomplete, the form opens an email draft to the public contact address.
- Set `KARDAN_NONCE_CSP=1` at build and runtime to enforce nonces on inline scripts in production. This mode renders localized pages on demand. The default retains static generation and applies the other CSP directives. Keep this value consistent between the build and its deployment.
- Keep secrets out of Git and use dedicated environment settings for production and preview.

## Repository guidance

Before changing framework-specific code, read `AGENTS.md` and verify the relevant APIs against the installed Next.js version. Keep changes focused, run the available quality checks, and avoid committing local IDE metadata or secrets.
