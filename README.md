# PaaS Test Deploy

A minimal Node.js application for validating the Arad PaaS deployment flow.

## Endpoints

- `GET /` returns application information.
- `GET /health` returns readiness status.

## Run locally

```bash
npm install
npm test
npm start
```

The service listens on `PORT`, defaulting to `3000`.
