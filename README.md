# Abdulla Swalih N M — Portfolio

Next.js 16 · TypeScript · Tailwind CSS 4 · static, Vercel-ready, no database or paid services.

## Run locally
```bash
npm install
cp .env.example .env.local      # set NEXT_PUBLIC_SITE_URL (http://localhost:3000 is fine for dev)
npm run dev                     # http://localhost:3000
npm run check                   # validate content, lint, typecheck, tests, production build
```

## Content (no UI code changes needed)
| What | Where |
|---|---|
| Profile, contact, about | `content/profile.json` |
| Experience / Education / Skills / Certifications | `content/*.json` |
| Projects | `content/projects/<slug>.json` |
| Project images | `public/images/projects/<slug>/` (referenced as `/images/projects/<slug>/x.png`) |
| Resumes | `public/resumes/` + `manifest.json` (see its README) |

`null` or empty values are hidden on the site. Content is validated against `src/lib/schema.ts`; a typo or missing field fails the build with the file name.

### Add a project
1. Copy `content/projects/_template.json` to `content/projects/<slug>.json` (file name = `slug`, lowercase-kebab-case).
2. Fill in only what is verified; delete sections you have no data for. Set `"verified": true` once checked.
3. `npm run validate:content`. The project appears in the list, filters, sitemap, QR page and related-projects automatically.

Fields: `categories` (from the fixed list in `schema.ts`), `type` (professional|academic|personal), `status` (completed|ongoing|planned), `featured`, `date` (YYYY or YYYY-MM, for "newest" sort), `technologies`, `overview`, `objectives`, `solution`, `architecture.steps` (rendered as a flow diagram), `methodology`, `challengesSolutions`, `results.metrics` (`value` numeric only if you want it charted, `chart: true`), `contributions.mine/team`, `gallery` (image/video), `resources`, `future`.

## Deploy (GitHub + Vercel)
1. `git init`, commit, push to a new GitHub repo (`.env*` is git-ignored).
2. Vercel → Add New Project → import the repo (framework auto-detected, no config needed).
3. Settings → Environment Variables: `NEXT_PUBLIC_SITE_URL=https://your-domain.com` (Production). Redeploy.
4. Custom domain: Vercel → Settings → Domains → add the domain and set the DNS records Vercel shows (A record for apex, CNAME `www`). HTTPS is automatic.

Do the QR step only after the final domain is live.

## Generate the final QR code
1. Confirm `NEXT_PUBLIC_SITE_URL` is your permanent https domain and the site is redeployed.
2. Open `https://your-domain.com/qr`. Pick the destination (home by default), then download **SVG** (best for print) or the **3600 px PNG**.
3. Scan with an Android and an iPhone camera; confirm it opens the production site.
The page disables downloads while the URL is localhost, a Vercel preview/deployment URL or the example placeholder. The QR stays valid as long as the domain is unchanged — adding projects or replacing resumes needs no new QR.

## Design decisions & limitations
- **No contact form**: a static site can't deliver mail without a backend; mailto/LinkedIn links avoid a form that could falsely report success.
- Architecture diagrams are an accessible HTML flow (steps), not Mermaid, to avoid client JS; images/SVGs can be added via `gallery`.
- lucide-react v1 has no brand icons, so LinkedIn/GitHub use generic icons.
- Tested: content validation, 11 unit tests (schema, search/filter/sort, related projects, QR URL guard), lint, typecheck, production build, HTTP smoke test of all routes. **Not yet done**: Lighthouse/axe audits, real-device and browser checks of mobile layout, light mode and QR scanning.
