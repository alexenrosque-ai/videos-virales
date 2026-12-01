# La máquina

- En la nube (Claude Code en la web), la voz de ElevenLabs falla con «fetch failed / ENOTFOUND»: el `fetch` de Node no usa
  el proxy de red por sí solo. Se lanza con `NODE_USE_ENV_PROXY=1` (y la clave la pone el proxy:
  `ELEVENLABS_API_KEY=sk_proxyinjected`), por ejemplo:
  `NODE_USE_ENV_PROXY=1 ELEVENLABS_API_KEY=sk_proxyinjected node motor/voz.mjs <proyecto>`.
