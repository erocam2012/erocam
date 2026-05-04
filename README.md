# Erocam Commerce Starter (Rivhit + iCredit)

This repository now contains a starter backend for a custom ecommerce system that integrates with:
- Rivhit Online API (products, invoices)
- iCredit API (payment page checkout)

## Quick start

```bash
npm install
cp .env.example .env
npm run dev
```

## Implemented endpoints

- `GET /health`
- `GET /api/products/sync` - pull products from Rivhit
- `POST /api/checkout/start` - create iCredit payment URL
- `POST /api/checkout/webhook/icredit` - on paid, create Rivhit tax invoice
- `POST /api/sync/run` - placeholder bidirectional sync trigger

## Notes

- Do **not** commit real API tokens.
- Current endpoints are scaffolding and may require adjustment to exact Rivhit/iCredit endpoint names from your docs.
- Recommended next step: add DB (PostgreSQL + Prisma), queues, and admin product content layer.
