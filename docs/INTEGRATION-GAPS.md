# Integration gaps

| Capability | Frontend evidence | Missing requirement |
|---|---|---|
| Authentication | Supabase client and auth bundles | New Supabase URL/key, Auth configuration, redirect URLs and RLS |
| Model catalog | get_public_ai_config RPC | Database function/table and vetted catalog |
| AI chat | /api/chat and evil-chat | Backend and provider API key stored as server secret |
| Web search | webSearch request flag and source events | Authorized search provider and backend adapter |
| Deep reasoning | deepThink request flag | Server-side routing and supported model |
| Images | images payload and chat-images bucket | Storage policies, validation and vision provider |
| TTS | voice-tts function URL | TTS provider and server secret |
| Conversations | chat_sessions, chat_messages, profiles, referrals references | Schema, ownership constraints and RLS |
| Payments | Upgrade/payment UI | Merchant account, verified webhooks and plan mapping |

Do not point the recovered frontend at a different database until compatibility has been implemented and tested. The connected Supabase account had only inactive projects; no active project matching the archived backend was available.
