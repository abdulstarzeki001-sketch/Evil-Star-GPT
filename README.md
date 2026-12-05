# Evil Star GPT — Recovered Client

This repository is the recovery and deployment workspace for the supplied EvilGPT browser archive.

## Status
- Original browser bundle: recovered locally as 155 website files.
- Deployment foundation and audit documentation: committed.
- Original EvilGPT backend: not included in supplied archive.
- Supabase production project: not currently connected to an active matching project.
- Live AI inference: not enabled until a provider and server-side secret are configured.

## Documentation
- docs/RECOVERY-AUDIT.md
- docs/INTEGRATION-GAPS.md
- docs/DEPLOYMENT.md

## Runtime
The included wrangler.jsonc configures Cloudflare Workers Static Assets. Deploy only after confirming Cloudflare Workers Builds/CLI authentication and serving all local assets.

The static pages still contain references to the original EvilGPT Supabase project and its server endpoints. Do not expect the original login, model routing, image handling, TTS, payment, or chat to work from static hosting alone. Do not redirect them to a different database without completing and verifying the backend migration.

## Security
Never commit Supabase service-role keys, provider API keys, payment secrets, passwords, or tokens. Use platform secret stores.
