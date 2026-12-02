# CurlTech LLC commercial website

`gacurl/gacurl-web` is the canonical repository for [curltechllc.com](https://curltechllc.com), the CurlTech LLC commercial website. The Next.js App Router site presents services and project work and provides a direct email contact path.

## Hosting and repository status

Vercel is the current commercial production host. The approved target is a portable Next.js static export served by Cloudflare Workers Static Assets. Static export is pending implementation and verification. DNS authority migration and website cutover are separate operations, each requiring owner approval.

`gregcurl.dev` is the professional website. Its existing GitHub Pages site remains in service through acceptance of its replacement, which will use a separate repository, deployment, and rollback path. The commercial repository’s approved rename to `gacurl/curltech-web` is tracked separately. [Architecture decision](https://github.com/gacurl/gacurl-web/issues/76#issuecomment-7355715598)

## Local development

```bash
npm ci
npm run dev
```

Run `npm run build` to check the current production build. The checked-in app requires no project-specific environment variables for development or builds. See the [environment and configuration contract](docs/environment-contract.md).

## Repository documentation

- [Repository instructions](AGENTS.md)
- [Hosting strategy and deployment rollback](docs/hosting-strategy.md)
- [DNS migration and rollback strategy](docs/dns-cutover.md)
- [Shared branding baseline and pending decisions](docs/shared-branding.md)

The [public copy voice audit](docs/public-copy-voice-audit.md) and [copy cohesion review](docs/public-copy-cohesion-recon.md) record earlier development findings.
