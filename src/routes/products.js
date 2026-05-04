import { fetchProductsFromRivhit } from '../services/productService.js';

export async function handleProductsRoutes(req, res, json) {
  if (req.url === '/api/products/sync' && req.method === 'GET') {
    try {
      const data = await fetchProductsFromRivhit();
      json(res, 200, { ok: true, source: 'rivhit', data });
    } catch (error) {
      json(res, 500, { ok: false, error: error.message });
    }
    return true;
  }

  return false;
}
