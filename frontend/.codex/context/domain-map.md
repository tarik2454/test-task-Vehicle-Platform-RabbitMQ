# Frontend Domain Map

## Platform Home

- `src/app/(portal)/(home-page)/page.tsx`
- Navigation to user and vehicle management.
- Styles: colocated `page.module.scss`.

## Users

- Route entry: `src/app/(portal)/users/page.tsx`.
- Interactive screen and form/table compositions:
  `src/app/(portal)/users/_components/`.
- Loads, creates, and deletes users.
- Requests: `src/server/users.ts`.
- Backend owner: `user-service` on port `4001`.

## Vehicles

- Route entry: `src/app/(portal)/vehicles/page.tsx`.
- Interactive screen and form/table compositions:
  `src/app/(portal)/vehicles/_components/`.
- Loads users and vehicles, creates vehicles, and deletes vehicles.
- Requests: `src/server/vehicles.ts` and `src/server/users.ts`.
- Backend owner: `vehicle-service` on port `4002`.

## Shared UI

- Shared application shell and layout primitives live in
  `src/components/common/`.
- Buttons, panels, tables, and pagination live in `src/components/ui/`.

## Application States

- `src/app/global-error.tsx`
- `src/app/error.tsx`
- `src/app/not-found.tsx`

Before changing shared UI, API helpers, or types, inspect every active consumer.
