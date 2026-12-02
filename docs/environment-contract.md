# Environment and Configuration Contract

## Current requirements

The checked-in commercial website requires no project-specific environment variables for local development, the build, or application runtime. The application and Next.js configuration do not read any, and the checked-in build workflow supplies none. A local `.env.local` file is unnecessary. See [the example file](../.env.example).

Contact uses a public email link defined in source. The metadata origin is also defined in source and will be corrected under the separate commercial metadata issue.

## Obsolete placeholders

`NEXT_PUBLIC_APP_URL`, `CONTACT_EMAIL`, `STRIPE_PUBLIC_KEY`, and `STRIPE_SECRET_KEY` have no consumers in the checked-in application or build configuration. They have been removed from the example.

## Static export and public build-time values

The approved Cloudflare Workers Static Assets target serves the exported files without application runtime environment variables or secret bindings. If a future change needs public build-time configuration, document each variable and its consumer. Values embedded in exported HTML or JavaScript are public and require a rebuild to change. Treat `NEXT_PUBLIC_` values as public. Keep secrets out of source, tracked environment files, logs, and exported assets. [Hosting strategy](./hosting-strategy.md) · [Next.js environment variables](https://nextjs.org/docs/app/guides/environment-variables)

## Future integrations and deployment credentials

Contact forms, Stripe checkout and webhooks, and admin or session configuration require separately approved implementation before they enter the application contract.

Deployment credentials belong to the authorized deployment tooling. Store them in that tooling’s secret store when needed and keep them out of the application configuration and static artifact.
