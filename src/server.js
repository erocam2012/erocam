import http from 'node:http';
import { env } from './config/env.js';
import { handleProductsRoutes } from './routes/products.js';
import { handleCheckoutRoutes } from './routes/checkout.js';
import { handleSyncRoutes } from './routes/sync.js';

function json(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(body));
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', chunk => (data += chunk));
    req.on('end', () => {
      if (!data) return resolve({});
      try { resolve(JSON.parse(data)); } catch (err) { reject(err); }
    });
  });
}

const server = http.createServer(async (req, res) => {
  try {
    if (req.url === '/health' && req.method === 'GET') {
      return json(res, 200, { ok: true, service: 'erocam-commerce', env: env.NODE_ENV });
    }

    const handledByProducts = await handleProductsRoutes(req, res, json);
    if (handledByProducts) return;

    const handledByCheckout = await handleCheckoutRoutes(req, res, json, parseBody);
    if (handledByCheckout) return;

    const handledBySync = await handleSyncRoutes(req, res, json);
    if (handledBySync) return;

    return json(res, 404, { ok: false, error: 'Not found' });
  } catch (error) {
    return json(res, 500, { ok: false, error: error.message });
  }
});

server.listen(env.PORT, () => {
  console.log(`Server listening on :${env.PORT}`);
});
