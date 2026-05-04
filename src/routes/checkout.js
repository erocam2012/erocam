import { createPaymentPage } from '../integrations/icreditClient.js';
import { createTaxInvoiceForPaidOrder } from '../services/orderService.js';

export async function handleCheckoutRoutes(req, res, json, parseBody) {
  if (req.url === '/api/checkout/start' && req.method === 'POST') {
    try {
      const { amount, orderId, customerEmail } = await parseBody(req);
      const data = await createPaymentPage({ amount, orderId, customerEmail });
      json(res, 200, { ok: true, data });
    } catch (error) {
      json(res, 500, { ok: false, error: error.message });
    }
    return true;
  }

  if (req.url === '/api/checkout/webhook/icredit' && req.method === 'POST') {
    try {
      const { paid, order } = await parseBody(req);
      if (!paid) return json(res, 200, { ok: true, skipped: true });
      const invoice = await createTaxInvoiceForPaidOrder(order);
      json(res, 200, { ok: true, invoice });
    } catch (error) {
      json(res, 500, { ok: false, error: error.message });
    }
    return true;
  }

  return false;
}
