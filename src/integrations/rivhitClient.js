import { env } from '../config/env.js';

export async function rivhitRequest(path, payload) {
  const response = await fetch(`${env.RIVHIT_API_BASE_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      apiToken: env.RIVHIT_API_TOKEN,
      ...payload,
    }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Rivhit API error ${response.status}: ${text}`);
  }

  return response.json();
}
