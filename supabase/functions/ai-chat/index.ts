import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2.57.0";

const appOrigin = Deno.env.get("APP_ORIGIN") ?? "";
const corsHeaders = {
  "Access-Control-Allow-Origin": appOrigin,
  "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Vary": "Origin",
};

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json; charset=utf-8" },
  });
}

Deno.serve(async (req: Request) => {
  const origin = req.headers.get("Origin") ?? "";
  if (req.method === "OPTIONS") {
    if (origin !== appOrigin) return new Response(null, { status: 403 });
    return new Response(null, { headers: corsHeaders });
  }
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);
  if (!appOrigin || origin !== appOrigin) return json({ error: "Origin not allowed" }, 403);

  const auth = req.headers.get("Authorization");
  if (!auth?.startsWith("Bearer ")) return json({ error: "Authentication required" }, 401);

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
  const providerKey = Deno.env.get("AI_PROVIDER_API_KEY");
  const providerBase = Deno.env.get("AI_PROVIDER_BASE_URL");
  const model = Deno.env.get("AI_DEFAULT_MODEL");
  if (!supabaseUrl || !anonKey) return json({ error: "Server authentication is not configured" }, 503);
  if (!providerKey || !providerBase || !model) return json({ error: "AI provider is not configured" }, 503);

  let providerUrl: URL;
  try {
    providerUrl = new URL(providerBase);
    if (providerUrl.protocol !== "https:") throw new Error("HTTPS required");
  } catch {
    return json({ error: "AI provider endpoint must be a valid HTTPS URL" }, 503);
  }

  const supabase = createClient(supabaseUrl, anonKey, {
    global: { headers: { Authorization: auth } },
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data: userData, error: userError } = await supabase.auth.getUser();
  if (userError || !userData.user) return json({ error: "Invalid session" }, 401);

  let body: { messages?: unknown };
  try { body = await req.json(); } catch { return json({ error: "Invalid JSON" }, 400); }
  if (!Array.isArray(body.messages) || body.messages.length === 0 || body.messages.length > 30) {
    return json({ error: "messages must contain 1–30 items" }, 400);
  }

  const messages = body.messages.map((m) => {
    if (!m || typeof m !== "object") return null;
    const item = m as Record<string, unknown>;
    if (!(["user", "assistant"].includes(String(item.role)))) return null;
    if (typeof item.content !== "string" || item.content.length > 12000) return null;
    return { role: item.role as "user" | "assistant", content: item.content };
  });
  if (messages.some((m) => m === null)) return json({ error: "Invalid message format" }, 400);

  const endpoint = new URL("chat/completions", providerUrl.toString().replace(/\/$/, "") + "/");
  let response: Response;
  try {
    response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${providerKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model,
        messages,
        stream: true,
        max_tokens: 2048,
      }),
    });
  } catch {
    return json({ error: "AI provider is unreachable" }, 502);
  }

  if (!response.ok || !response.body) {
    console.error("AI provider error", response.status);
    return json({ error: "AI provider request failed" }, 502);
  }

  return new Response(response.body, {
    status: 200,
    headers: {
      ...corsHeaders,
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      "X-Content-Type-Options": "nosniff",
    },
  });
});
