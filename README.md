# Evil Star GPT — recovered web client

The release package includes **155 recovered website files**, preserved with their original case-sensitive names, plus a safe backend and deployment foundation.

## Infrastructure created
### Supabase
- Project: `evil-star-gpt`
- Ref: `igqfhvbpdqpomrpihldh`
- Region: `eu-central-1`
- URL: `https://igqfhvbpdqpomrpihldh.supabase.co`
- Public key: `sb_publishable_k_AADbqX7C6fewlpuIMGJg_PHr6_NBi`
- Migration applied: `initial_ai_chat_schema`
- Tables: `ai_chat_sessions`, `ai_chat_messages`; RLS enabled.
- Edge Function: `ai-chat`, ACTIVE, JWT verification enabled.

### Cloudflare
- Worker: `evil-star-gpt-web`
- URL: `https://evil-star-gpt-web.workers.dev`
- Observability logs and traces enabled.
- Current Worker is a temporary static/health placeholder. Original site assets are not yet deployed to it.

## GitHub import status
The original 155 website assets are packaged locally but **are not yet imported into this GitHub repository**. The linked GitHub connector supports text-file content operations, not binary-safe upload from the local package. Use the included `push_to_github.py` from the extracted release directory on a machine with Git and GitHub credentials:

```bash
python3 push_to_github.py
```

The script clones the existing repository, copies the complete release directory while excluding caches and secrets, commits and pushes to `main` without force-push.

## Remaining production setup
1. Import 155 original assets into GitHub.
2. Upload the static asset directory to Cloudflare Workers Static Assets.
3. Adapt the recovered frontend, which still references the old backend, to the new Supabase project.
4. Set Edge Function secrets: `APP_ORIGIN`, `AI_PROVIDER_API_KEY`, `AI_PROVIDER_BASE_URL`, `AI_DEFAULT_MODEL`.
5. Add provider-specific quotas and abuse monitoring, then test signup/login, streaming, storage, and RLS end-to-end.

Do not commit service-role keys, provider API keys, payment secrets, passwords, or tokens.

## Safety
This is a general-purpose assistant foundation. It does not implement malware, credential theft, covert access, command-and-control, unauthorized exploitation, evasion, or arbitrary remote command execution.
