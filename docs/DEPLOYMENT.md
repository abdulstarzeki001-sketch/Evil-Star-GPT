# Deployment

## Cloudflare Workers Static Assets
1. Connect the repository to Cloudflare Workers Builds or use an authenticated CLI.
2. Project root: /.
3. Build command: none for the static recovered client.
4. Deploy with the included wrangler.jsonc.
5. Verify /chat.html, /auth.html, /reset-password.html and all asset requests.
6. Add a custom domain only after confirming DNS ownership and TLS.

## Supabase
The connected projects were inactive during preparation. Select or create a project deliberately; creation may incur charges.
1. Apply migrations under supabase/migrations.
2. Configure Auth redirect URLs for the final Worker hostname.
3. Set provider credentials as Edge Function secrets.
4. Deploy the ai-chat function.
5. Test authentication, quotas, streaming, data isolation and RLS before routing the recovered UI to the new backend.

Never commit service-role keys, provider API keys or payment secrets.
