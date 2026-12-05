# Evil Star GPT — Recovered Web Client

This repository contains the recovered 155-file browser client and a safe, authenticated AI chat backend foundation.

## Supabase project
- Project: `evil-star-gpt`
- Ref: `igqfhvbpdqpomrpihldh`
- Region: `eu-central-1`
- API URL: `https://igqfhvbpdqpomrpihldh.supabase.co`
- Public frontend key: `sb_publishable_k_AADbqX7C6fewlpuIMGJg_PHr6_NBi`

The public key is intended for browser use. Never commit service-role keys, provider keys, payment secrets, or private credentials.

## Included
- Recovered browser pages and bundled assets from the 155-file archive.
- Supabase migration with owner-scoped chat sessions/messages and RLS.
- Supabase Edge Function `ai-chat`, requiring a valid JWT.
- Cloudflare Worker Static Assets configuration.
- Recovery, deployment, and integration audit documents.

## Current deployment status
- Supabase database migration: applied.
- Supabase Edge Function `ai-chat`: deployed and active.
- AI provider routing: awaiting server-side `AI_PROVIDER_API_KEY`, `AI_PROVIDER_BASE_URL`, and `AI_DEFAULT_MODEL` secrets.
- Recovered frontend still references the original backend endpoints; a frontend adapter/migration is required before its login/chat flows use this new Supabase project.
- Cloudflare Worker: not yet deployed.
- GitHub import of original 155 files: pending binary-safe Git transport; see `PUSH-TO-GITHUB.md`.

## Static preview
Run a local HTTP server from the repository root:

```bash
python3 -m http.server 8788
```

Open `http://localhost:8788/chat.html`. Static preview does not restore backend features until the integration is completed.

## Safe operation
This is a general-purpose assistant foundation. It does not implement malware, credential theft, covert access, command-and-control, unauthorized exploitation, evasion, or arbitrary remote command execution.
