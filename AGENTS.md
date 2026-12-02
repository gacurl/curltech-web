# AGENTS.md

## Mission and repository boundaries

`gacurl/gacurl-web` is the canonical codebase for `curltechllc.com`, CurlTech LLC’s commercial website. It explains the company’s services, shows credible project work, and gives prospective clients a clear way to make contact.

`gregcurl.dev` is the professional website and will have its own repository, deployment, and rollback path. Preserve the legacy professional website through acceptance of its replacement. The approved rename of this commercial repository to `gacurl/curltech-web` is a separate issue. Preserve the original slug for GitHub redirects after the rename.

Keep the public website focused on commercial content and contact. AssetTrack, Google Workspace email, the professional site, and client systems are outside this repository’s operating scope. Treat sibling repositories as separate projects with their own instructions. Do not import their `AGENTS.md`, agent instructions, or application assumptions.

## Authority and evidence

1. Follow direct owner instructions and the approved scope and acceptance criteria of the active GitHub issue.
2. Follow approved CurlTech Web Ecosystem decisions for shared architecture and operating policy. [Issue #76](https://github.com/gacurl/gacurl-web/issues/76#issuecomment-7355715598) records the approved website architecture.
3. Follow this file for repository-specific execution and verification.
4. Use checked-in code and configuration to establish what is implemented, and deployment evidence to establish what is live. Use supporting repository docs for context and procedures.

Surface material conflicts. Where a conflict would change issue scope, architecture, or production behavior, resolve it with the owner before proceeding.

## Current hosting and target architecture

Vercel serves `curltechllc.com` until an authorized production cutover. The approved target is a Next.js static export deployed as portable assets to a dedicated Cloudflare Workers Static Assets project. Keep the commercial and professional repositories, deployments, and rollback paths independent. Target zero recurring website hosting costs where practical.

Keep routes and features compatible with static export as the target is implemented. Request-time compute, new runtime services, or a departure from the approved hosting model require an architecture decision before implementation.

## Issue workflow and implementation

- Use one GitHub issue, one branch, and one focused PR per concern. Confirm the issue, branch, and worktree before editing. Stop if the branch is wrong or unexpected changes overlap the work.
- Before editing, inspect the affected code and describe the smallest design and verification that satisfy the issue. Use the approved issue or design as implementation authority. Seek owner review when a material architecture or scope decision is unresolved.
- Preserve the Next.js App Router, public route behavior, and existing styling conventions unless the issue explicitly changes them. Keep changes small, incremental, and easy to review and verify.
- Prefer simple code and existing conventions. Avoid hidden refactors, unrelated cleanup, speculative abstraction, and full-site redesigns outside approved scope. Create `codex/` or `.codex/` directories only when explicitly directed.
- After merging a PR, return to a clean, synchronized `main` before starting unrelated work.
- Create release tags only when explicitly requested by the owner.

## Security and verification

- Preserve existing build, dependency review, and CodeQL checks. Make changes to dependencies, CI, or deployment configuration only within explicit issue scope. Keep secrets out of source, logs, and generated public artifacts.
- Run focused checks and `npm run build` for implementation changes. For documentation-only changes that do not affect the app, review the scoped diff and run `git diff --check`.
- For user-facing changes, inspect affected routes at relevant desktop and mobile widths when practical. Report what was actually verified, distinguish local checks from hosted checks, and include concise manual verification steps and any checks that could not be completed.

## Branding, accessibility, and content

- Follow the approved shared branding specification when available. Until then, use existing approved assets and styling conventions. Keep visual changes minimal and intentional. Share branding guidance and assets without introducing a software dependency solely for branding.
- For affected interfaces, preserve responsive layouts, semantic markup, keyboard navigation, visible focus, readable contrast, and appropriate text alternatives for images.
- Position CurlTech around operational systems, disciplined delivery, practical modernization, and real project work. Use Smart Brevity and clear language that helps a prospective client decide whether to get in touch.
- Use concrete, supportable proof. Describe project scope, production status, customer outcomes, and business impact accurately. Avoid hype and inflated claims.
- Protect client confidentiality. Obtain authorization before publishing client-specific material.

## Production changes and protected services

- Obtain explicit owner approval for the action and target before a production deployment, hosting or domain binding change, DNS authority migration, website cutover, or hosting retirement. Issue approval and PR merge authorize code changes within scope. Production actions use their own approval.
- Treat DNS authority migration and website cutover as separate operations. Document the affected hostnames, protected dependencies, verification, and rollback before each operation. Keep the prior hosting and restoration path available through acceptance.
- Preserve AssetTrack, Google Workspace email and its DNS records, the legacy professional website, and unrelated client systems. Escalate any proposed change that would affect a protected service before acting.
