# Evil Star GPT — Recovered Web Client

This repository is the recovery and deployment workspace for the supplied EvilGPT browser archive.

## Supabase
- Project: `evil-star-gpt`
- Ref: `igqfhvbpdqpomrpihldh`
- Region: `eu-central-1`
- API URL: `https://igqfhvbpdqpomrpihldh.supabase.co`
- Publishable key: `sb_publishable_k_AADbqX7C6fewlpuIMGJg_PHr6_NBi`
- Migration `initial_ai_chat_schema`: applied successfully.
- Tables `ai_chat_sessions`, `ai_chat_messages`: created with RLS enabled.
- Edge Function `ai-chat`: active, JWT verification enabled.

## Cloudflare
- Worker: `evil-star-gpt-web`
- workers.dev hostname: `evil-star-gpt-web.workers.dev`
- Worker upload: successful.
- Observability logs and traces: enabled.
- Current Worker is a temporary health/static placeholder. The 155 original assets have not yet been deployed to it.

## GitHub import status
The repository contains deployment documentation and a safe backend scaffold. The original 155 web files exist in the supplied release ZIP and local working folder, but are not yet committed to this GitHub repository. A binary-safe Git transport is still required to import image/font assets and all case-sensitive bundles.

## Remaining integration
1. Import all 155 recovered original files through Git push/binary-safe transfer.
2. Deploy the same assets to Cloudflare Workers Static Assets.
3. Connect the recovered frontend to the new Supabase project; the source HTML currently still references the previous backend.
4. Configure the AI provider through Supabase Edge Function secrets: `AI_PROVIDER_API_KEY`, `AI_PROVIDER_BASE_URL`, `AI_DEFAULT_MODEL`, and `APP_ORIGIN`.
5. Add the chosen provider secret before enabling inference; never commit it to GitHub.
6. Validate signup/login, chat streaming, history isolation, CORS, quota enforcement and provider failures before public use.

## Security
This repository is a general-purpose AI assistant foundation. It does not provide malware, credential theft, covert access, command-and-control, unauthorized exploitation, evasion, or arbitrary remote command execution. Never commit service-role keys, provider API keys, payment secrets, passwords, or tokens.
