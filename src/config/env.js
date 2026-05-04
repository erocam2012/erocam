const required = [
  'RIVHIT_API_TOKEN',
  'ICREDIT_GROUP_PRIVATE_TOKEN'
];

for (const key of required) {
  if (!process.env[key]) {
    console.warn(`[WARN] Missing env var: ${key}`);
  }
}

export const env = {
  NODE_ENV: process.env.NODE_ENV ?? 'development',
  PORT: Number(process.env.PORT ?? 3001),
  RIVHIT_API_BASE_URL: process.env.RIVHIT_API_BASE_URL ?? 'https://api.rivhit.co.il',
  RIVHIT_API_TOKEN: process.env.RIVHIT_API_TOKEN ?? '',
  ICREDIT_API_BASE_URL: process.env.ICREDIT_API_BASE_URL ?? 'https://testicredit.rivhit.co.il/API',
  ICREDIT_GROUP_PRIVATE_TOKEN: process.env.ICREDIT_GROUP_PRIVATE_TOKEN ?? '',
};
