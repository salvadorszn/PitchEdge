import { handleApi, sendJson } from '../src/api.mjs';

export default async function handler(req, res) {
  try {
    const proto = req.headers['x-forwarded-proto'] || 'https';
    const host = req.headers['x-forwarded-host'] || req.headers.host || 'localhost';
    const urlObj = new URL(req.url || '/api/health', `${proto}://${host}`);

    const rewrittenRoute = urlObj.searchParams.get('__route');
    if (rewrittenRoute) {
      urlObj.pathname = rewrittenRoute;
      urlObj.searchParams.delete('__route');
    }

    await handleApi(req, res, urlObj, { cdnCache: true });
  } catch (err) {
    console.error('Vercel API error:', err);
    if (!res.headersSent) {
      sendJson(res, 500, { error: err.message || 'Internal Server Error' });
    } else {
      res.end();
    }
  }
}
