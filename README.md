# daytoo-website

Public static site for **Daytoo** — brand home, support, privacy, terms, and account deletion (Traditional Chinese and English).

No application source code. Aligned with `Hojean130/gooriva-privacy` (GitHub Pages, `main` → root).

**App repository:** `Hojean130/Daytoo` remains **private**. This repo holds only the allowlisted HTML/CSS/JS files.

## Local preview

From this repository root:

```bash
python3 -m http.server 8765
```

Open http://127.0.0.1:8765/index.html

Link check (from private engineering tree): `support-site/verify-links.sh`

Brand static assets (logos, favicons, `og-image.png`) live under `assets/` and site root; staged together via `scripts/export-support-site-public.sh`.

## GitHub Pages (after Founder authorizes push)

- **Owner:** [Hojean130](https://github.com/Hojean130)
- **Repository:** `daytoo-website` (public)
- **Branch / path:** `main` → `/` (root)
- **Example URLs (once live):**
  - https://hojean130.github.io/daytoo-website/
  - https://hojean130.github.io/daytoo-website/privacy.html
  - https://hojean130.github.io/daytoo-website/support.html

## Operator (cross-app baseline)

- **Brand:** HJC Studio (see also `habitooo-website` copyright holder)
- **Privacy / support contact:** `jean29532788130@gmail.com` (published on `gooriva-privacy`)

Edit `site-config.json` for effective dates and governing-law text after Founder / counsel sign-off.

## Staging from private Daytoo repo (maintainers only)

```bash
# In Daytoo-int-02 engineering tree — does not push
./scripts/export-support-site-public.sh
```

Output: `.local/support-site-public-staging/` (gitignored). Copy those files here when authorized.