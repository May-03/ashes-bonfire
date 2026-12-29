const CORS = { "Access-Control-Allow-Origin": "*", "Content-Type": "application/json" };

export async function onRequestGet({ env }) {
  if (!env.ASHES_KV) return new Response(JSON.stringify({ sparks: [], total: 0 }), { headers: CORS });
  const raw = await env.ASHES_KV.get("sparks_list");
  const total = Number(await env.ASHES_KV.get("sparks_total")) || 0;
  return new Response(JSON.stringify({ sparks: raw ? JSON.parse(raw) : [], total }), { headers: CORS });
}

export async function onRequestPost({ request, env }) {
  if (!env.ASHES_KV) return new Response(JSON.stringify({ ok: true }), { headers: CORS });
  try {
    const body = await request.json();
    const text = String(body.text || "").trim().slice(0, 200);
    if (!text) return new Response(JSON.stringify({ error: "Empty" }), { status: 400, headers: CORS });
    const city = request.cf?.city || request.cf?.country || "the world";
    const raw = await env.ASHES_KV.get("sparks_list");
    const list = raw ? JSON.parse(raw) : [];
    list.unshift({ city, text, warmth: 1, ts: Date.now() });
    await env.ASHES_KV.put("sparks_list", JSON.stringify(list.slice(0, 50)));
    const total = (Number(await env.ASHES_KV.get("sparks_total")) || 0) + 1;
    await env.ASHES_KV.put("sparks_total", String(total));
    return new Response(JSON.stringify({ ok: true, total }), { headers: CORS });
  } catch (e) {
    return new Response(JSON.stringify({ error: "Invalid" }), { status: 400, headers: CORS });
  }
}
