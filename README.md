# Vehicle Platform frontend

Manage users and their vehicles in a Next.js dashboard. When you create a user,
the [backend](https://github.com/tarik2454/backend-web-app-Vehicle-Platform-RabbitMQ) creates a default vehicle asynchronously through RabbitMQ.

[Open the demo](https://vehicle-platform-rabbitmq.vercel.app/users) · [Quick start](#quick-start) · [Checks](#checks) · [Roadmap](docs/ROADMAP.md)

Use synthetic data only. The demo APIs allow public reads and writes.

## Quick start

Start the [backend](https://github.com/tarik2454/backend-web-app-Vehicle-Platform-RabbitMQ#quick-start) first.
With Git and Docker Compose installed, run the following in a separate terminal.

```sh
git clone https://github.com/tarik2454/test-task-Vehicle-Platform-RabbitMQ.git
cd test-task-Vehicle-Platform-RabbitMQ
docker compose up --build -d
```

Open [the dashboard](http://localhost:3000). Use `docker compose logs -f frontend`
to follow startup and `docker compose down` to stop the frontend.
If port 3000 is occupied, run `FRONTEND_PORT=3001 docker compose up --build -d`.

## Usage

Open [Users](http://localhost:3000/users), create a user and check their vehicles.
Refresh the list after the vehicle service processes the event.
See the [event walkthrough](https://github.com/tarik2454/backend-web-app-Vehicle-Platform-RabbitMQ#follow-a-user-creation-event) for details.

### Run without Docker

With Node.js 22 installed, run the following from the repository root.

```sh
npm ci
npm run dev
```

The [HTTP client](src/server/index.ts) uses the browser hostname and
ports `4001` and `4002` by default. See [the environment example](.env.example)
for overrides. Only use public API origins in these variables.

## Checks

From the repository root, run `npm ci` once and then run the same checks as CI.

```sh
npm run format:check
npm run lint
npm run type-check
npm run build
```

The [pre-commit hook](.husky/pre-commit) runs lint-staged and type checking
for frontend changes. Both `stage` and `prod` require a pull request and
the [Frontend check](.github/workflows/frontend-ci.yml).

## Project structure

| Path                                     | Responsibility                              |
| ---------------------------------------- | ------------------------------------------- |
| [src/](src/)                             | Next.js dashboard and its development tools |
| [docker-compose.yml](docker-compose.yml) | Local dashboard container                   |
| [public/](public/)                       | Static assets                               |

## Deployment

Application changes on `prod` deploy to Vercel after CI passes.
See [Deployment](docs/DEPLOYMENT.md) for the Vercel configuration.

## Documentation and support

- [Roadmap](docs/ROADMAP.md)
- [Backend repository](https://github.com/tarik2454/backend-web-app-Vehicle-Platform-RabbitMQ)
- [Report an issue](https://github.com/tarik2454/test-task-Vehicle-Platform-RabbitMQ/issues)
