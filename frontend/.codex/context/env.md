# Frontend Environment

## Runtime Addresses

- Frontend: `http://localhost:3000`
- User API: browser hostname on port `4001`
- Vehicle API: browser hostname on port `4002`

## Current API Resolution

`src/server/index.ts` reads `NEXT_PUBLIC_USER_API_URL` and
`NEXT_PUBLIC_VEHICLE_API_URL` at build time. Set both HTTPS origins on Vercel.
Locally they default to the browser hostname (localhost on the server) with
ports 4001 and 4002.

## Docker

Docker Compose publishes the frontend on port `3000` by default and supports a
`FRONTEND_PORT` override for production. The backend APIs remain on ports `4001`
and `4002`; database and RabbitMQ host ports are bound to `127.0.0.1`. The
frontend container starts after both backend containers have started, but
Compose does not currently wait for backend HTTP health checks.

Never commit `frontend/.env` or add real credentials to `.codex`.
