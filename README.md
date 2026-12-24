# TalariaOS Frontend

Web client for TalariaOS, built with React 19, TypeScript, and Vite.

## Stack

- **UI:** React 19, MUI, Emotion, Roboto
- **Routing:** React Router
- **State:** Redux Toolkit, redux-saga, redux-persist
- **HTTP:** Axios
- **Forms:** Formik + Yup
- **Dates:** Luxon (`@mui/x-date-pickers`)
- **Tooling:** Vite, Vitest, ESLint, Prettier, Husky, commitlint
- **API types:** `@hey-api/openapi-ts`

## Prerequisites

- Node.js `v26.15.1` (see [`.nvmrc`](.nvmrc))
- npm
- TalariaOS backend running locally at `http://localhost:3000` (needed for API calls and OpenAPI type generation)

## Getting started

1. Use the project Node version:

```bash
nvm use
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the project root:

```bash
VITE_API_URL=http://localhost:3000/api
```

`VITE_API_URL` is required and typed in [`src/vite-env.d.ts`](src/vite-env.d.ts).

4. Generate API types from the backend OpenAPI spec:

```bash
npm run generate:api
```

This command reads `http://localhost:3000/docs-json` and writes [`src/models/api.d.ts`](src/models/api.d.ts). That file is gitignored, so a fresh clone needs this step before TypeScript can compile.

5. Start the development server:

```bash
npm run dev
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Typecheck with `tsc -b` and build for production |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Run ESLint and apply fixes |
| `npm run format` | Format the repo with Prettier |
| `npm run tsc:check` | Typecheck without emitting files |
| `npm run generate:api` | Generate TypeScript types from the backend OpenAPI spec |

Vitest is installed and configured in [`vitest.config.ts`](vitest.config.ts). There is no `test` script in `package.json` yet. Test helpers live in [`src/testUtils`](src/testUtils).

## Project structure

```
talariaos-frontend/
├── scripts/                  # OpenAPI type copy/format helper
├── src/
│   ├── Components/           # Shared UI (Header, Footer, route guards)
│   ├── Context/              # Reserved context modules (currently empty)
│   ├── core/                 # Axios instance, token provider, store injector
│   ├── enums/                # Shared constant maps and derived types
│   ├── Layouts/              # Authenticated and guest layouts
│   ├── models/               # App types and generated OpenAPI types
│   ├── Pages/                # Route-level pages
│   ├── redux/                # Store, reducers, sagas, domain/action modules
│   ├── schemas/              # Yup validation schemas
│   ├── services/             # API service functions
│   ├── testUtils/            # Test store and render helpers
│   ├── utils/                # Shared helpers
│   ├── main.tsx              # App bootstrap
│   └── routes.tsx            # Route tree
├── openapi-ts.config.ts      # OpenAPI type generation config
└── vite.config.ts
```

Imports from `src/` use the `@/` alias, for example `@/redux/store`.

## Routing and authentication

Routes are defined in [`src/routes.tsx`](src/routes.tsx).

| Path | Guard | Layout | Page |
| --- | --- | --- | --- |
| `/` | `ProtectedRoute` | Authenticated | Home |
| `/login` | `GuestRoute` | Guest | Login |
| `*` | — | — | Redirects to `/` |

- [`ProtectedRoute`](src/Components/Routes/ProtectedRoute/index.tsx) sends unauthenticated users to `/login`.
- [`GuestRoute`](src/Components/Routes/GuestRoute/index.tsx) sends authenticated users to `/`.
- The authenticated layout renders Header, page content, and Footer.
- The guest layout renders page content only.

The login page uses Formik and the Yup schema in [`src/schemas/auth.ts`](src/schemas/auth.ts). On submit it dispatches `loginAction`. After a successful login, the page navigates to `/`.

## Redux

State is organized by **domain**, then by **action**. The current domain is `auth`, and the current async action is `login`.

```
src/redux/
├── store.ts
├── rootReducer.ts
├── rootSagas.ts
├── redux.d.ts
└── auth/
    ├── types.ts
    ├── slice.ts
    ├── sagas.ts
    ├── model/
    │   └── AuthStore.d.ts
    └── login/
        ├── slice.ts
        └── sagas.ts
```

### File roles

| File | Role |
| --- | --- |
| `store.ts` | Creates the store, starts sagas, exports typed hooks |
| `rootReducer.ts` | Combines domain reducers and applies persistence |
| `rootSagas.ts` | Starts every domain watcher |
| `redux.d.ts` | Global Redux types, including `TBaseReduxState` |
| `<domain>/types.ts` | Domain and action type constants |
| `<domain>/slice.ts` | Combines action reducers and re-exports actions |
| `<domain>/sagas.ts` | Domain watchers (`takeEvery`, and similar) |
| `<domain>/model/*.d.ts` | Domain store types |
| `<domain>/<action>/slice.ts` | Action state and reducers |
| `<domain>/<action>/sagas.ts` | Worker saga for that action |

### Login flow

1. The UI dispatches `loginAction`.
2. `watchLogin` in `src/redux/auth/sagas.ts` listens for `LOGIN`.
3. `loginSaga` in `src/redux/auth/login/sagas.ts` calls `authService.login`.
4. Success or failure dispatches `loginSuccessAction` or `loginErrorAction`.
5. `src/redux/auth/login/slice.ts` updates `state.auth.login`.

### Conventions

- Read and write state with `useAppDispatch` and `useAppSelector` from [`src/redux/store.ts`](src/redux/store.ts).
- Shared async fields (`data`, `isLoading`, `error`, `success`) live on `TBaseReduxState` in [`src/redux/redux.d.ts`](src/redux/redux.d.ts).
- `auth.login` is persisted. The root persist config blacklists `auth` so that slice is persisted once, through the auth persist config.
- Register every new domain in `rootReducer.ts` and every new watcher in `rootSagas.ts`.

To add another action to `auth`, for example `register`:

```
src/redux/auth/
├── types.ts                 # add REGISTER
├── slice.ts                 # combine the register reducer
├── sagas.ts                 # add watchRegister
├── login/
└── register/
    ├── slice.ts
    └── sagas.ts
```

Then add `watchRegister()` to `rootSagas.ts`.

## API and tokens

HTTP calls go through the Axios instance in [`src/core/mainServicesAxiosInstance.ts`](src/core/mainServicesAxiosInstance.ts).

- The request interceptor attaches `Authorization: Bearer <accessToken>` from [`tokenProvider`](src/core/tokenProvider.ts).
- On `401`, the response interceptor refreshes tokens with `POST /auth/refresh` and retries the original request once.
- These paths skip the refresh flow: `/auth/login`, `/auth/refresh`, `/auth/magic-link`, `/public/`.
- If refresh fails, or no refresh token is available, the interceptor dispatches `logoutAction`.

[`src/main.tsx`](src/main.tsx) keeps `tokenProvider` in sync with `state.auth.login` and injects `store.dispatch` through [`storeInjector`](src/core/storeInjector.ts). That avoids a circular import between the store, sagas, services, and Axios.

Auth service methods in [`src/services/auth.ts`](src/services/auth.ts):

| Method | Endpoint |
| --- | --- |
| `login` | `POST /auth/login` |
| `refresh` | `POST /auth/refresh` |
| `getMe` | `GET /auth/me` |

## API types

`npm run generate:api` uses [`openapi-ts.config.ts`](openapi-ts.config.ts) and [`scripts/write-api-types.mjs`](scripts/write-api-types.mjs) to generate [`src/models/api.d.ts`](src/models/api.d.ts).

App-facing types alias those generated DTOs:

- [`src/models/Auth.d.ts`](src/models/Auth.d.ts): `TLoginResponse`, `TRefreshResponse`, `TLoginPayload`
- [`src/models/User.d.ts`](src/models/User.d.ts): `TUser`, `TProfileResponse`

Re-run `npm run generate:api` after backend contract changes. The backend must be running at `http://localhost:3000`.

## Code conventions

- Path alias: `@/` maps to `src/`.
- Interfaces use the `I` prefix. Type aliases use the `T` prefix.
- ESLint enforces import order and blank lines before `return`, blocks, and `case`/`default`.
- Prettier uses single quotes, semicolons, no trailing commas, and a print width of 120.
- Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/).
- Husky `pre-commit` runs `npm run lint` and `npm run tsc:check`.
- Husky `commit-msg` runs commitlint.

## Adding a feature

1. Create the page at `src/Pages/<Name>/index.tsx`.
2. Export it from [`src/Pages/index.tsx`](src/Pages/index.tsx).
3. Register the route in [`src/routes.tsx`](src/routes.tsx), under the authenticated or guest branch.
4. Add API calls in `src/services/`.
5. Add Redux domain/action folders using the `auth/login` pattern, then register them in `rootReducer.ts` and `rootSagas.ts`.
6. Add Yup schemas in `src/schemas/` when the feature has a form.
7. If the backend contract changed, run `npm run generate:api`.
