# Repository Instructions

- For any work under `frontend/`, read and follow `frontend/AGENTS.md`.

## Development

Start the APIs in the separate `backend-web-app-Vehicle-Platform-RabbitMQ`
repository first. The browser uses ports 4001 and 4002 by default.

From this repository root, run `docker compose up --build` for the dashboard
or `cd frontend && npm ci && npm run dev` for local Node.js development.
Open http://localhost:3000. Use `docker compose down` to stop the UI container.
