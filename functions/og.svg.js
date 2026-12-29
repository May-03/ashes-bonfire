export async function onRequestGet() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#05070e"/>
      <stop offset="65%" stop-color="#110d18"/>
      <stop offset="100%" stop-color="#2a150b"/>
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="100%" r="55%">
      <stop offset="0%" stop-color="rgba(249,115,22,0.55)"/>
      <stop offset="100%" stop-color="rgba(0,0,0,0)"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#sky)"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <rect x="44" y="44" width="1112" height="542" fill="none" stroke="rgba(253,230,138,0.3)" stroke-width="2"/>
  <circle cx="170" cy="140" r="28" fill="#fef9c3"/>
  <circle cx="182" cy="133" r="26" fill="#080a13"/>
  <text x="600" y="170" fill="#fde68a" font-family="Georgia, serif" font-size="28" letter-spacing="8" text-anchor="middle">ASHES</text>
  <text x="600" y="295" fill="#fbf7ef" font-family="Georgia, serif" font-size="68" font-style="italic" text-anchor="middle">What are you ready to let go of?</text>
  <text x="600" y="375" fill="#cbd5e1" font-family="Georgia, serif" font-size="28" text-anchor="middle">Write it down. Watch it turn to embers. No login, no judgment.</text>
  <rect x="410" y="435" width="380" height="72" rx="36" fill="#d97706"/>
  <text x="600" y="481" fill="#fffaf0" font-family="sans-serif" font-size="24" font-weight="700" letter-spacing="2" text-anchor="middle">SIT BY THE FIRE →</text>
</svg>`;
  return new Response(svg, {
    headers: { "Content-Type": "image/svg+xml; charset=utf-8", "Cache-Control": "public, max-age=86400" }
  });
}
