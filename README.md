# CurlTech LLC commercial website

`gacurl/curltech-web` is the canonical repository for [curltechllc.com](https://curltechllc.com), the CurlTech LLC commercial website. The Next.js App Router site presents services and project work and provides a direct email contact path.

## Hosting and repository status

Vercel is the current commercial production host. The approved target is the Next.js static export served by Cloudflare Workers Static Assets. DNS authority migration and website cutover are separate operations, each requiring owner approval.

`gregcurl.dev` is the professional website. Its existing GitHub Pages site remains in service through acceptance of its replacement, which will use a separate repository, deployment, and rollback path. [Architecture decision](https://github.com/gacurl/gacurl-web/issues/76#issuecomment-7355715598)

## Local development

```bash
npm ci
npm run dev
```

Use Node.js 20.9 or later. Run `npm ci` and `npm run build` to generate the deployable `out/` directory. No project-specific environment variables are required. For local export checks, serve `out/` with a static file server that resolves extensionless page URLs and returns HTTP 404 for missing files. See the [routing example and verification results](docs/hosting-strategy.md#static-export) and the [environment and configuration contract](docs/environment-contract.md).

## Repository documentation

- [Repository instructions](AGENTS.md)
- [Hosting strategy and deployment rollback](docs/hosting-strategy.md)
- [DNS migration and rollback strategy](docs/dns-cutover.md)
- [Shared branding baseline and pending decisions](docs/shared-branding.md)

The [public copy voice audit](docs/public-copy-voice-audit.md) and [copy cohesion review](docs/public-copy-cohesion-recon.md) record earlier development findings.
