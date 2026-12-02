# Hosting Strategy

## Approved hosting model

`curltechllc.com` is the commercial website. Its canonical repository is `gacurl/curltech-web`, and Vercel remains its host until an authorized production cutover. `gregcurl.dev` is the professional website. Its replacement will use a separate repository, and its existing GitHub Pages site stays available through replacement acceptance.

The approved target is one Cloudflare Workers Static Assets project per site, each serving a portable Next.js static export and maintaining its own deployment and rollback history. Pages is a viable static host with previews and rollbacks. Workers Static Assets fits the approved model because each project can serve the exported directory without a Worker script and keep its assets tied to a deployable version. [Architecture decision](https://github.com/gacurl/gacurl-web/issues/76#issuecomment-7355715598) · [Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/) · [Cloudflare’s Pages-to-Workers comparison](https://developers.cloudflare.com/workers/static-assets/migration-guides/migrate-from-pages/)

## Static export

Use the [static-site acceptance procedure and candidate results](static-site-validation.md) for local and hosted verification.

With Node.js 20.9 or later, run `npm ci` and `npm run build`. Next.js uses `output: "export"` to generate the deployable `out/` directory. Keep pages renderable at build time, precompute any dynamic route parameters, and use local assets or an export-compatible image loader. Request-time cookies and headers, Server Actions, ISR, and default Next.js image optimization fall outside the static export contract.

For local verification, point a static server at the absolute path to `out/`. Serve `index.html` at `/`, map the four slashless routes to their matching HTML files, redirect their trailing-slash variants, and serve `404.html` with HTTP 404 for missing paths. For example, use this Nginx server block with its standard MIME types configuration.

```nginx
server {
    listen 127.0.0.1:8080;
    root /absolute/path/to/out;
    error_page 404 /404.html;

    location = / { try_files /index.html =404; }
    location = /404.html { internal; }
    location ~ ^/(about|projects|services|contact)/$ {
        return 308 /$1$is_args$args;
    }
    location ~ ^/(about|projects|services|contact)$ {
        try_files $uri.html =404;
    }
    location / { try_files $uri =404; }
}
```

Issue #85 local verification used Node.js 24.3.0 and the locked Next.js 16.2.6. The build generated all five public pages, `404.html`, and the static and brand assets. A loopback static server returned HTTP 200 for all five direct URLs and 13 assets, HTTP 308 for the four trailing-slash variants, and HTTP 404 with the exported error page for missing routes and assets. Headless Chrome at 1440 × 900 and 390 × 844 verified client navigation, active links, image loading, contact email links, and theme persistence across reload. Vercel Preview routing and hosted CI results are pending. [Next.js static export guide](https://nextjs.org/docs/app/guides/static-exports)

Issue #86 sets the exported canonical and Open Graph URLs to the apex `https://curltechllc.com` with the corresponding path for each public page. The production apex currently returns HTTP 308 to `www.curltechllc.com`, so the canonical URLs point to a redirect. Aligning the live redirect with the apex canonical is deferred to a separately authorized hosting change.

## Cost and platform limits

Target $0 in recurring website hosting charges on Workers Free. Ordinary static asset requests are free and unlimited. The current Free limits are 20,000 asset files per Worker version and 25 MiB per file. Check artifact size and file count before deployment, and check build quotas if Cloudflare-hosted builds are adopted. Worker execution and optional Workers Caching can change the billing assumptions. Verify account plans, shared hosting dependencies, and actual savings before retiring existing hosting. Domain renewals and Google Workspace are outside the website-hosting target. [Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/) · [Workers limits](https://developers.cloudflare.com/workers/platform/limits/)

## Deployment and rollback

Build each site from a reviewed commit with locked dependencies. Record its commit, artifact checksum, uploaded Worker version, and previous known-good version. Verify the candidate on a temporary endpoint or version URL, then deploy the verified version under explicit owner approval. Start with manual releases and preserve existing GitHub checks. Rehearse rollback and recheck routes and assets after either promotion or rollback. [Workers version URLs](https://developers.cloudflare.com/workers/versions-and-deployments/version-urls/)

Cloudflare retains Worker versions and Pages deployments for 30 days, with exceptions for the 100 most recent and those currently deployed. Worker rollback is limited to the 100 most recently published versions. Retain the known-good artifact and its deployment configuration so it can be redeployed if the prior version is no longer eligible for rollback. [Cloudflare retention announcement](https://developers.cloudflare.com/changelog/post/2026-11-19-workers-pages-version-retention/) · [Workers rollback limits](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/)

For a failed initial cutover, restore the prior hostname routing and provider bindings. Keep the commercial Vercel project and the professional GitHub Pages deployment available through their respective acceptance windows. Workers Custom Domains require a Cloudflare-managed zone. Handle DNS authority migration and website cutover as separate approved operations, with a verified restoration path for each. Preserve AssetTrack, Google Workspace email, and unrelated client systems. [Workers Custom Domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/)

## Commercial repository rename

The commercial repository was renamed in place from `gacurl/gacurl-web` to `gacurl/curltech-web`. Keep the former slug reserved to preserve GitHub redirects. Use the new slug for clone remotes and integrations, and check external action references explicitly because GitHub does not redirect them. Verify GitHub checks and a Vercel preview before connecting Cloudflare to the new slug. [Issue #84](https://github.com/gacurl/curltech-web/issues/84) · [GitHub repository rename guidance](https://docs.github.com/en/repositories/creating-and-managing-repositories/renaming-a-repository)

## Pending verification

Follow-on verification includes hosted routing, rename integration behavior, Cloudflare release and rollback behavior, full DNS and DNSSEC inventory, and actual hosting costs. The architecture approval establishes the target. Operational changes require separate authorization.
