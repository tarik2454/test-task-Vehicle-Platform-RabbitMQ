# Vehicle Platform frontend on Vercel

[Frontend](https://vehicle-platform-rabbitmq.vercel.app/users) · [User API](https://user-service-production-06e65740.up.railway.app/users) · [Vehicle API](https://vehicle-service-production-abb77acb.up.railway.app/vehicles)

> **Use synthetic data only.** The demo APIs allow unauthenticated reads
> and writes from any origin. RabbitMQ event logs include email addresses.
> Keep database and broker credentials out of the frontend.

## Automatic releases

[Deploy frontend](../.github/workflows/deploy.yml) runs on pushes to `prod`
that change application files. The [CI workflow](../.github/workflows/frontend-ci.yml)
checks formatting, lint, types and the build before deployment. Pull requests
and `stage` pushes never deploy.

Restrict the GitHub environment `production` to the `prod` branch. Add
`VERCEL_ORG_ID` and `VERCEL_PROJECT_ID` as environment variables and
`VERCEL_TOKEN` as a project-scoped environment secret. Keep Git-based
auto-deployments disabled on Vercel to avoid duplicate releases.

## Vercel

Use project `vehicle-platform-rabbitmq`, the repository root (leave Root Directory empty), Next.js
and Node.js 22. Set the following production variables before building.

```dotenv
NEXT_PUBLIC_USER_API_URL=https://user-service-production-06e65740.up.railway.app
NEXT_PUBLIC_VEHICLE_API_URL=https://vehicle-service-production-abb77acb.up.railway.app
```

Deploy from the repository root with the frontend project selected.
Rebuild when either origin changes. Use separate resources for any future previews.

## Verify the demo

Open the dashboard and check that the users and vehicles lists load over HTTPS.
The [backend guide](https://github.com/tarik2454/backend-web-app-Vehicle-Platform-RabbitMQ/blob/stage/docs/DEPLOYMENT.md)
covers the Railway services, event delivery and database configuration.
