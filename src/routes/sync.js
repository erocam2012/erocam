export async function handleSyncRoutes(req, res, json) {
  if (req.url === '/api/sync/run' && req.method === 'POST') {
    json(res, 200, { ok: true, message: 'Sync job accepted' });
    return true;
  }

  return false;
}
