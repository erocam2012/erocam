import { env } from '../config/env.js';

export async function createPaymentPage({ amount, orderId, customerEmail }) {
  const response = await fetch(`${env.ICREDIT_API_BASE_URL}/PaymentPageRequest.svc/GetUrl`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      GroupPrivateToken: env.ICREDIT_GROUP_PRIVATE_TOKEN,
      Amount: amount,
      ExternalDealID: orderId,
      CustomerEmail: customerEmail,
    }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`iCredit API error ${response.status}: ${text}`);
  }

  return response.json();
}
