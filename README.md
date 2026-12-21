# SSAT — Smart Sustainable Air Technology

Corporate website for **S.S. Air Technology (SSAT)** — an Egyptian manufacturer of
energy-efficient fans, fan boxes and HVAC units (6th of October City, Egypt).
All content is real, extracted from the client's original site and official PDFs.

Static export (`output: 'export'`) → builds to `out/`, deployable to GitHub Pages,
Hostinger, or any static host.

## Stack

- **Next.js 15** (App Router) + **React 19**
- **Tailwind CSS 3.4** · **lucide-react** · **Fontsource** (Inter + Space Grotesk, self-hosted)
- Content in plain JS modules (`data/`) — no CMS, no backend

## Quick start

```bash
make            # list all commands
make install    # install deps (skipped when already up to date)
make dev        # dev server → http://localhost:3000
make build      # production build → out/
make preview    # build + serve out/ → http://localhost:4000
make clean      # remove .next and out
```

## Project structure

```
app/                  # routes + layout; icon.svg / apple-icon.png = favicon
components/           # UI components (Navbar, Footer, ProductCard, …)
data/                 # all site content: company, products, productDetails
public/images/        # photos; product shots at products/<slug>.jpg
lib/paths.js          # path-prefix helper for GitHub Pages
.github/workflows/    # deploy.yml — auto-build + publish to Pages
Makefile              # install / dev / build / preview / clean
```

## Deployment

### GitHub Pages

The repo ships with `.github/workflows/deploy.yml` that builds and publishes automatically:

1. Push the code to the **main** branch of a **public** repo:
   `git push origin <your-branch>:main`
2. **Settings → Pages → Source: GitHub Actions** (one-time).
3. Run — or re-run — the **Deploy to GitHub Pages** workflow from the **Actions** tab.

The site goes live at `https://<user>.github.io/<repo-name>/` and redeploys on every push to
`main`. The base path is derived from the repo name automatically — no configuration needed.

### Hostinger (or any static host)

```bash
make build      # no base path set → root-based paths
# upload the contents of out/ to public_html/
```

No code changes required; `.github/workflows/deploy.yml` can be deleted if unused.

## Placeholders

Replace when the client provides real data (search `PLACEHOLDER` in the code):

1. **Photos** — AI-generated stand-ins; swap `public/images/products/<slug>.jpg` and bump
   `PRODUCT_IMG_VERSION` in `data/products.js` for cache-busting
2. **Header/footer logo** — text wordmark (the official icon is already the site favicon)
3. **Clima Green application lists** — confirm for CG-IDEC / CG-AHU / CG-PACU-A
4. **Filter SQD datasheet** — missing; WhatsApp request CTA shown instead
5. **SEO metadata** — `metadataBase`, canonical and OG image once the domain is final
6. **Waiting on data** — client logos, project references, certifications
