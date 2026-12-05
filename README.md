# Evil Star GPT — Safe Recovery Workspace

This repository currently contains the deployment documentation and a safe, authenticated, general-purpose AI chat backend scaffold.

## Import status
The recovered browser archive contains 155 original website files. It is packaged locally in the release archive, but the original HTML/assets have **not yet been imported into this GitHub repository**. Do not deploy this repository as the finished website yet.

## Included in this repository
- `docs/RECOVERY-AUDIT.md` — recovered frontend/backend references.
- `docs/INTEGRATION-GAPS.md` — missing production dependencies.
- `docs/DEPLOYMENT.md` — deployment sequence.
- `docs/SAFE-SCOPE.md` — permitted product scope.
- `wrangler.jsonc` — Cloudflare Workers Static Assets configuration.
- `supabase/config.toml`, migration and `ai-chat` Edge Function — starter backend.

## Service status
- Original EvilGPT backend was not present in the supplied archive.
- The connected Supabase projects were paused/inactive during inspection.
- No production AI provider secret is configured.
- The recovered static frontend still references its original Supabase project and server endpoints.
- No public deployment has been completed.

## Safe operation
This workspace is for a general-purpose assistant with authenticated chat and private conversation storage. It does not implement malware, credential theft, covert remote access, command-and-control, unauthorized exploitation, evasion, or arbitrary remote command execution.

## Security
Never commit service-role keys, provider API keys, payment secrets, passwords, or tokens. Use platform secret stores.
