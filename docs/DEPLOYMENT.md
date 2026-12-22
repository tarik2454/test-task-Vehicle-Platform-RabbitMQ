# Vehicle Platform on Railway and Vercel

[Frontend](https://vehicle-platform-rabbitmq.vercel.app/users) · [User API](https://user-service-production-06e65740.up.railway.app/users) · [Vehicle API](https://vehicle-service-production-abb77acb.up.railway.app/vehicles)

> **Use synthetic data only.** The demo APIs allow unauthenticated reads
> and writes from any origin. RabbitMQ event logs include email addresses.
> Keep database and broker credentials out of the frontend.

## Automatic releases

[Deploy changed applications](../.github/workflows/deploy.yml) compares the
trees before and after each push to `prod`, including multi-commit pushes
and merges. A new branch uses an empty baseline. Moving a file between
applications selects both. Root documentation and workflow edits alone
do not trigger releases.

| Changed directory  | CI workflow                                                | Production target       |
| ------------------ | ---------------------------------------------------------- | ----------------------- |
| `frontend/`        | [Frontend](../.github/workflows/frontend-ci.yml)           | Vercel                  |
| `user-service/`    | [User API](../.github/workflows/user-service-ci.yml)       | Railway user-service    |
| `vehicle-service/` | [Vehicle API](../.github/workflows/vehicle-service-ci.yml) | Railway vehicle-service |

Each release job runs directly in the production workflow after its own CI
passes. Only release jobs have access to the production environment. A failure in one application does not block
the others. Pull requests, pushes to `stage` and manual CI runs never deploy.
Keep provider Git auto-deployments disabled to avoid duplicate releases.

The GitHub environment `production` allows only the `prod` branch. Store
`VERCEL_ORG_ID`, `VERCEL_PROJECT_ID` and `RAILWAY_PROJECT_ID` as environment
variables. Store the project-scoped `VERCEL_TOKEN` and the Railway production
project token `RAILWAY_TOKEN` as environment secrets. Rotate tokens before
expiry. Keep database and RabbitMQ credentials on Railway.

## Railway

All three services share the [Railway allowance](https://docs.railway.com/pricing/free-plan).
Check workspace usage regularly. Sleeping services cannot process messages
until they wake, and AMQP traffic can keep the containers active.

1. Use a single project with three services. Deploy `rabbitmq` first using
   a Dockerfile containing `FROM rabbitmq:4-alpine`. Mount a persistent
   volume at `/var/lib/rabbitmq`. Do not add a public domain or TCP proxy.
2. Set `RABBITMQ_DEFAULT_USER=vehicleapp`, a randomly generated hexadecimal
   `RABBITMQ_DEFAULT_PASS`, `RABBITMQ_NODENAME=rabbit@localhost` and
   `RABBITMQ_SERVER_ADDITIONAL_ERL_ARGS=+S 1:1 +A 4` before first startup.
3. For each API, set `DATABASE_URL` to its own direct Neon TLS connection
   string. The Neon resources are `vehicle-platform-users` and
   `vehicle-platform-vehicles`. The container runs Drizzle migrations on
   startup using `MIGRATION_DATABASE_URL` if provided or `DATABASE_URL`
   otherwise. Check the target database before deploying.
4. Set `PORT=8080` on both APIs and generate an HTTPS domain for each.
   Set `RABBIT_URL` on both using this Railway variable reference.

   ```text
   amqp://vehicleapp:${{rabbitmq.RABBITMQ_DEFAULT_PASS}}@rabbitmq.railway.internal:5672/%2F
   ```

5. Deploy each API from its own directory as the upload root. Use the
   service Dockerfile and its default start command. With a linked Railway
   project, run the following from the repository root, excluding local
   secrets and generated files from uploads.

   ```sh
   railway up vehicle-service --path-as-root --service vehicle-service
   # Wait for the vehicle log to confirm the user.created subscription.
   railway up user-service --path-as-root --service user-service
   ```

## Vercel

Use project `vehicle-platform-rabbitmq`, root directory `frontend`, Next.js
and Node.js 22. Set the following production variables before building.

```dotenv
NEXT_PUBLIC_USER_API_URL=https://user-service-production-06e65740.up.railway.app
NEXT_PUBLIC_VEHICLE_API_URL=https://vehicle-service-production-abb77acb.up.railway.app
```

Deploy from the repository root with the frontend project selected.
Rebuild when either origin changes. Use separate resources for any future previews.

## Verify the demo

Check both API domains using `GET /users` and `GET /vehicles`. Create a
synthetic user via the user API and check for a matching default vehicle.
Follow the producer and consumer logs for publication, receipt, insertion
and acknowledgement. A working HTTP API alone does not confirm broker
connectivity.

## Delivery limitations

Start the vehicle service first so the queue is bound before publication.
The producer does not wait for broker confirmation. A user can be saved
without a vehicle. Duplicate deliveries can create duplicate vehicles.
The consumer acknowledges unexpected event shapes and rejects malformed
JSON or failed inserts without requeueing. There is no automatic reconnect
in the application. Check the subscription after a broker interruption.
