import { rivhitRequest } from '../integrations/rivhitClient.js';

export async function fetchProductsFromRivhit() {
  // Endpoint name may differ by tenant configuration/documentation version.
  return rivhitRequest('/OnlineAPI/Item.List', { page: 1, perPage: 100 });
}
