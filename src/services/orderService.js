import { rivhitRequest } from '../integrations/rivhitClient.js';

export async function createTaxInvoiceForPaidOrder(order) {
  return rivhitRequest('/OnlineAPI/Document.New', {
    documentType: 'TaxInvoice',
    customer: order.customer,
    items: order.items,
    reference: order.id,
  });
}
