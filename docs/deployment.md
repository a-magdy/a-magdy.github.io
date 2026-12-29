# Deployment

The site is fully static (`dist/`). It deploys to **GitHub Pages** via
`.github/workflows/pages.yml` on every push to `main` (or a manual run).

## One-time setup

1. Repo → **Settings → Pages → Build and deployment → Source: GitHub Actions**.
2. Run the "Deploy to GitHub Pages" workflow (Actions tab → Run workflow), or push to `main`.
3. The site is served at `https://a-magdy.github.io/`.

The workflow reads the Pages URL from `actions/configure-pages` and passes it to Astro as
`SITE` and `BASE_PATH`. Use `url()` from `src/lib/url.ts` for internal links instead of a bare `/path`.

## Custom domain (later)

1. Settings → Pages → Custom domain → enter the domain, tick "Enforce HTTPS".
2. At the DNS provider: a `CNAME` for `www` → `a-magdy.github.io`, and for the apex the four
   GitHub Pages `A` records (185.199.108.153, .109.153, .110.153, .111.153).
3. Re-run the workflow.
