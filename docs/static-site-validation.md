# Commercial static-site acceptance

Use this procedure for the commercial export before a hosting change. Record the date, candidate SHA, tools, server routing, expected result, actual result, and PASS, FAIL, or NOT TESTED for each check. Open a separate issue for defects that require application changes.

## Build and serve locally

Start from a clean checkout with Node.js 20.9 or later and an empty build output directory. No project-specific environment variables are required.

```sh
git status --short
git rev-parse HEAD
node --version
npm --version
npm ci
npm run build
find out -maxdepth 1 -name '*.html' -print | sort
cmp public/brand/curltech-icon-square.png out/brand/curltech-icon-square.png
```

Serve only `out/` on loopback. The [static-export section](hosting-strategy.md#static-export) gives an Nginx example. An equivalent server must map slashless URLs to their HTML files, redirect the four trailing-slash page URLs while preserving query strings, and return the exported error page with HTTP 404 for missing pages and assets.

```sh
base=http://127.0.0.1:8080
for route in / /about /services /projects /contact; do
  curl -sS -o /dev/null -w '%{http_code} %{url_effective}\n' "$base$route"
done
rg --no-filename -o '(src|href)="/(_next/static|brand)/[^"]+"' out/{index,about,services,projects,contact}.html |
  cut -d '"' -f 2 | sort -u | while IFS= read -r asset; do
    curl -sS -o /dev/null -w '%{http_code} %{url_effective}\n' "$base$asset"
  done
for route in about services projects contact; do
  curl -sS -o /dev/null -w '%{http_code} %{redirect_url}\n' "$base/$route/?smoke=1"
done
for missing in /missing-page /missing-page/ /brand/missing.png /_next/static/missing.js; do
  body=$(mktemp)
  curl -sS -o "$body" -w '%{http_code} %{url_effective}\n' "$base$missing"
  cmp "$body" out/404.html
  rm -f "$body"
done
for page in index about services projects contact; do
  printf '\n%s\n' "$page"
  rg -o '<link[^>]*rel="canonical"[^>]*>|<meta[^>]*(property="og:(url|image)"|name="twitter:image")[^>]*>' "out/$page.html"
done
```

Expect 200 for the five pages and referenced CSS, JS, and brand assets. Expect 308 for the four slash variants in the local routing example and 404 with the exported body for each missing URL. Confirm exactly one canonical and one matching `og:url` per page. Home uses `https://curltechllc.com`. The other four append their slashless route. Each Open Graph and Twitter image must use `https://curltechllc.com/brand/curltech-icon-square.png`, with the same file available under the static server's base URL.

## Browser and owner acceptance

1. At 1440 × 900 and 390 × 844, load each route directly, then navigate with the menu and refresh. Check the current-link indicator, brand images, and horizontal overflow. Check both color schemes, initial system preference with cleared storage, and persistence after toggling and reloading.
2. Tab from the start of each page through the navigation, theme switch, and main actions. Check logical order, a visible focus indicator, activation with Enter or Space as appropriate, and the theme control's accessible name and pressed state. Inspect the page landmarks, heading, and image alternatives in DevTools. Review text and focus contrast in both themes, and use a screen reader to spot-check navigation and Contact.
3. Follow the homepage primary CTA and the consultation CTA on Home, Services, and Projects. Each opens Contact. Both email links target `greg@curltechllc.com`. With the intended device and mail handler, confirm one opens an addressed compose window and discard the draft.

## Candidate results — 2026-12-02

Candidate `5ab2201d82ff6164c9b38b99cf92cf9b4202d184` on `issue-7-11-static-validation`. Node.js 24.3.0, npm 11.4.2, Next.js 16.2.6, Chrome 158.0.8127.107. The local run reused the temporary Node HTTP and Chrome DevTools harness from #85 and #86 and extended it for this candidate. The documented Nginx configuration is an equivalent example and was not used for the run.

| Check | Expected | Actual | Status |
| --- | --- | --- | --- |
| Locked production build | Install and build succeed with the five prerendered pages, static assets, and exported error page. | `npm ci` and `npm run build` passed. The export contained 66 files, including the five page files and `404.html`. | PASS |
| Loopback HTTP | Five direct URLs and referenced assets return 200. Slash variants redirect with the query intact. Missing paths return 404. | Five page and 13 asset responses returned 200 and matched artifact bytes. Four slash variants returned 308 with the query preserved. Four missing page and asset requests returned 404 with the exported error body. | PASS |
| Automated Chrome navigation, branding, and theme | Direct loads and client navigation work. Images render, layouts fit, and theme preference persists. | At both widths, all five pages loaded in both themes without horizontal overflow. Images loaded, active links updated, and theme changes persisted across reload. | PASS |
| Automated accessibility smoke | Check basic DOM semantics and keyboard interaction. | Each route had a single main heading, labeled primary navigation, and correct alternatives for the wordmark and decorative seal. Automation checked the first three Tab stops and their `:focus-visible` state, Enter navigation, and the theme button's action label, pressed state, and Space activation at both widths in both themes. | PASS |
| Automated contact | Four CTAs reach Contact and both email links have the intended recipient. | All four navigated to Contact. Both links had the expected `mailto:greg@curltechllc.com` target and visible address. | PASS |
| Exported metadata | All five pages identify their own canonical path and use the same exported social image. | Parsed HTML contained exactly one matching canonical and Open Graph URL per page. Open Graph and Twitter image URLs matched the commercial path, and the exported PNG matched the source bytes. No sitemap or robots file was generated. | PASS |
| Owner visual and assistive-technology review | Readable branding and contrast, visible focus across the full tab sequence, and usable screen reader output. | No owner visual or screen reader review was performed. | NOT TESTED |
| Owner mail-handler check | A contact link opens an addressed draft in the intended mail client. | Targets were verified in Chrome. No external mail handler was launched and no email was sent. | NOT TESTED |
| Candidate GitHub checks | Build check, CodeQL Actions analysis, and Vercel status succeed. | GitHub reported all three successful at the candidate SHA. | PASS |
| Dependency review and Vercel browser routing | Review the applicable PR check and verify routing on the hosted candidate. | Dependency review was absent from the merge SHA results. Hosted browser routing was outside the loopback run. | NOT TESTED |

No defects were found by the executed candidate checks. The known apex-to-`www` redirect remains a deferred hosting concern.

## Cloudflare-dependent checks

These checks are **NOT TESTED** in #87. Local HTTP behavior verifies the export with the local routing rules.

- [#88 — Establish Cloudflare static asset deployment](https://github.com/gacurl/curltech-web/issues/88). On the authorized temporary endpoint, verify that the intended artifact is served as static assets, including CSS, JavaScript, App Router navigation payloads, and brand PNGs. Exercise all five direct URLs, slash redirects with the query preserved, and genuine 404s for missing pages and assets.
- [#89 — Validate Cloudflare deployment and rollback](https://github.com/gacurl/curltech-web/issues/89). Repeat the hosted smoke tests on the candidate and restored versions. Record the artifact and version IDs and confirm restoration reproduces the expected route and asset responses. When the custom-domain cutover is separately authorized, verify TLS, apex and `www` redirects, and whether the apex canonical URLs resolve directly to the intended pages.
