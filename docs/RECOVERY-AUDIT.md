# Recovery audit

The supplied archive contains a built client, not the original backend source. 155 website files were extracted. macOS __MACOSX metadata was excluded.

Pages: auth.html, chat.html, chat/index.html, reset-password.html.

Important assets:
- assets/chat-Br5BqZog.js — chat UI and stream handling
- assets/client-DcPTJvB5.js — Supabase client
- assets/aiConfigCache-D6rg5pqu.js — calls get_public_ai_config
- assets/createServerFn-Bv1ti8pZ.js — framework server-function client runtime
- assets/auth-BfN0TMZU.js and assets/useAuth-tH4hwfmI.js — auth client
- assets/UpgradeDialog-BKiNyspp.js — upgrade/payment UI
- assets/styles-CanlB1Ga.css — styling

Backend references observed:
- rmbqtzgfyotvxibrwqon.supabase.co
- Edge Function evil-chat
- Edge Function voice-tts
- RPC get_public_ai_config
- Storage bucket chat-images
- same-origin /api/chat

All local src/href references on the four pages resolved in local verification. Preserve case-sensitive bundle names.

Limitations: no original backend implementation, provider credentials, migrations, deployment config or original source tree were present. A static client upload is not equivalent to restoring the hosted service.
