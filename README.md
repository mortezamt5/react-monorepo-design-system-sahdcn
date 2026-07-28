# MVM Monorepo

npm workspaces monorepo with two React apps and a shared auth package.

## Structure

```
mvm-top/
├── apps/
│   ├── lms/          # Learning management app (port 5173)
│   └── sipazon/      # Merchant commerce app (port 5174)
├── packages/
│   └── auth/         # Shared auth UI + Zustand store factory
├── eslint.config.js  # Shared ESLint config
└── .prettierrc       # Shared Prettier config
```

## Packages

| Package        | Description                                                  |
| -------------- | ------------------------------------------------------------ |
| `@mvm/auth`    | Shared sign-in UI, Zustand store factory, and route guards   |
| `@mvm/lms`     | LMS dashboard with username/password auth strategy           |
| `@mvm/sipazon` | Sipazon merchant console with email + session token strategy |

## Auth architecture

Each app chooses its own strategy (fake demo, JWT, OAuth). Strategies implement the shared `AuthStrategy` interface and are wired through `createAuthModule()`.

### Session model

Auth state is an `AuthSession`:

- `user` — profile data
- `accessToken` / `refreshToken` — token pair
- `expiresAt` — access token expiry (ms)

The Zustand store persists the session, restores it on app load, and refreshes tokens automatically before expiry.

### Strategy factories (`@mvm/auth`)

| Factory                           | Use case                                       |
| --------------------------------- | ---------------------------------------------- |
| `createFakeCredentialsStrategy()` | Demo username/password with fake JWT + refresh |
| `createFakeOAuthStrategy()`       | Demo OAuth redirect + callback flow            |
| `createJwtCredentialsStrategy()`  | Real JWT login/refresh/logout API              |

### App auth modes

| App     | Env var          | Modes                     |
| ------- | ---------------- | ------------------------- |
| LMS     | `VITE_AUTH_MODE` | `fake` (default), `jwt`   |
| Sipazon | `VITE_AUTH_MODE` | `fake` (default), `oauth` |

```bash
# LMS with real JWT API
VITE_AUTH_MODE=jwt npm run dev:lms

# Sipazon with demo OAuth
VITE_AUTH_MODE=oauth npm run dev:sipazon
```

LMS JWT URLs (when `VITE_AUTH_MODE=jwt`):

- `VITE_AUTH_LOGIN_URL` (default `/api/auth/login`)
- `VITE_AUTH_REFRESH_URL` (default `/api/auth/refresh`)
- `VITE_AUTH_LOGOUT_URL` (default `/api/auth/logout`)

### Refresh token flow

1. On rehydrate, `initializeSession()` validates or refreshes expired sessions
2. `AuthProvider` schedules refresh 60s before `expiresAt`
3. If refresh fails, the session is cleared and the user is sent to sign-in

Shared exports:

- `createAuthModule(strategy)` — `useAuthStore`, `ProtectedRoute`, `AuthProvider`, `SignInCard`
- `selectAccessToken`, `selectAuthUser`, `selectIsAuthenticated` — store selectors

## Quick start

```bash
npm install
npm run dev:lms       # http://localhost:5173
npm run dev:sipazon   # http://localhost:5174
```

Demo credentials:

- **LMS** — any non-empty username and password
- **Sipazon** — valid email (e.g. `merchant@example.com`) and password with 6+ characters


## Stack

- React 19 + TypeScript + Vite
- Material UI 9
- Zustand (auth state)
- React Router 7
- ESLint 10 + Prettier

## future

Axios Interceptor برای Attach کردن Access Token
Permission/Role Based Access
Multi-tab Sync (Logout در همه تب‌ها)
Silent Refresh Queue (جلوگیری از چند Refresh همزمان)
React Query Integration
Token Rotation Support

Architectural Decision Record (ADR)
Global Dev Dependency
eslint → Linting tool that analyzes code to find and fix problems in JavaScript/TypeScript.
@eslint/js → Provides ESLint’s official base JavaScript rules and recommended configuration.
typescript-eslint → Enables ESLint to understand and lint TypeScript code properly.
prettier → Code formatter that ensures consistent code style automatically.
eslint-config-prettier → Disables ESLint rules that conflict with Prettier formatting.
eslint-plugin-react → Adds React-specific linting rules and best practices for JSX and components.
eslint-plugin-react-hooks → Enforces correct usage of React Hooks (rules of hooks).
husky → Runs Git hooks (like pre-commit checks) to automate quality checks before commits.
lint-staged → Runs linters only on staged Git files to make pre-commit checks fast and efficient.


### scripts
- `npm run dev` → Starts all workspace applications in development mode.
- `npm run dev:sipazon` → Starts the Sipazon application using its default development target.
- `npm run dev:web` → Runs the Sipazon web application in development mode.
- `npm run dev:desktop` → Runs the Sipazon Electron desktop application in development mode.

- `npm run build` → Builds all workspaces in the monorepo.
- `npm run build:sipazon` → Builds the Sipazon application using its default build target.
- `npm run build:web` → Creates a production build for the Sipazon web application.
- `npm run build:desktop` → Creates a production build for the Sipazon desktop application.

- `npm run lint` → Runs ESLint across the entire repository.
- `npm run lint:fix` → Automatically fixes ESLint issues where possible.

- `npm run format` → Formats all files using Prettier.
- `npm run format:check` → Checks if files are properly formatted.

- `npm run typecheck` → Runs TypeScript type checking for all workspaces.

- `npm run prepare` → Installs and configures Git hooks via Husky.


## Running the Project

### Development

Start all applications:

```bash
npm run dev
```

Start the Sipazon application:

```bash
npm run dev:sipazon
```

Start the web application:

```bash
npm run dev:web
```

Start the Electron desktop application:

```bash
npm run dev:desktop
```

### Production Build

Build all workspaces:

```bash
npm run build
```

Build the Sipazon application:

```bash
npm run build:sipazon
```

Build the web application:

```bash
npm run build:web
```

Build the Electron desktop application:

```bash
npm run build:desktop
```

### Code Quality

Run ESLint:

```bash
npm run lint
```

Fix ESLint issues automatically:

```bash
npm run lint:fix
```

Format source code:

```bash
npm run format
```

Verify code formatting:

```bash
npm run format:check
```

Run TypeScript type checking:

```bash
npm run typecheck
```

The desktop build output will be generated in the `dist-electron` and/or `release` directory depending on the Electron Builder configuration.


### Install Dependencies
npm install react react-dom -w @mvm/sipazon
