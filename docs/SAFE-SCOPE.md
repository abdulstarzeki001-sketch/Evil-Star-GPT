# Deployment scope

This repository can host a general-purpose assistant with authentication, private chat history and a server-side model gateway.

The deployed assistant must not provide malware, credential theft, persistence, covert remote access, command-and-control, unauthorized exploitation, evasion, or other harmful cyber operations. No endpoint in this repository runs shell commands or accepts arbitrary tool calls from the browser.

The AI gateway:
- requires a valid Supabase user session;
- accepts only user/assistant message text;
- selects the model from server configuration, not browser input;
- keeps provider credentials server-side;
- enforces message count and size limits;
- streams provider output.

Before public launch, add provider-specific rate limits, abuse monitoring, retention policy, and a tested content-safety layer.
