// Static asset worker for Hackpack (Cloudflare Sites).
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Single API endpoint that exposes the whole catalog as JSON for agents.
    if (url.pathname === '/api' || url.pathname === '/api.json') {
      if (request.method === 'OPTIONS') {
        return new Response(null, {
          status: 204,
          headers: {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'GET, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type',
            'Access-Control-Max-Age': '86400',
          },
        });
      }
      const assetUrl = new URL('/api.json', url);
      const response = await env.ASSETS.fetch(new Request(assetUrl, { method: 'GET' }));
      if (!response.ok) return response;
      const headers = new Headers(response.headers);
      headers.set('Content-Type', 'application/json; charset=utf-8');
      headers.set('Access-Control-Allow-Origin', '*');
      headers.set('Access-Control-Allow-Methods', 'GET, OPTIONS');
      headers.set('Cache-Control', 'public, max-age=300');
      return new Response(response.body, { status: response.status, headers });
    }

    const response = await env.ASSETS.fetch(request);
    if (response.status !== 404) return response;

    if (url.pathname === '/' || url.pathname.includes('.')) return response;

    const index = await env.ASSETS.fetch(new Request(new URL('/', url), { method: 'GET' }));
    if (!index.ok) return response;
    return new Response(index.body, {
      status: 404,
      headers: { 'Content-Type': 'text/html; charset=utf-8' },
    });
  },
};
