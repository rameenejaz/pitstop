# Commerce app authentication

This project includes a MySQL-backed Express API and an Apple-inspired, responsive web interface for registration and login.

## Features

- Customer registration and login with bcrypt password hashing (cost 12)
- Signed JWT bearer tokens with issuer/audience validation
- Logout invalidates all active tokens for that user using `users.token_version`
- Protected account endpoint and an admin-only users endpoint
- Server-side validation, duplicate-email handling, security headers, request-size limits, and login rate limiting
- Client-side inline validation, password reveal controls, persistent/session “Remember me”, accessible toast notifications, and protected dashboard redirect

## Run locally

1. Load a fresh database using [database/schema.sql](database/schema.sql). If you already loaded the previous schema, run [database/migrations/001_auth_roles.sql](database/migrations/001_auth_roles.sql) once instead.
2. Set database credentials in `.env`. The first `npm run dev:api` automatically creates a local `.env` with a cryptographically random JWT secret; edit its MySQL settings if your local setup differs. For production, copy `.env.example` and set every value explicitly.
3. Install dependencies, then start the API and React client in separate terminals:

```sh
npm install
npm run dev:api
npm run dev
```

Open `http://localhost:5173`. Vite proxies `/api` requests to the local API. For a production-style single server, run `npm run build` followed by `npm start`; Express will serve the generated React site from `web/dist`.
After loading the optional seed data, use `omar.khan@example.com` / `DemoPassword1` to exercise the admin endpoint.

## API

| Method | Path | Access | Purpose |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | Public | Create a customer and return a token |
| POST | `/api/auth/login` | Public | Authenticate and return a token |
| POST | `/api/auth/logout` | Bearer token | Revoke existing tokens for the current user |
| GET | `/api/auth/me` | Bearer token | Get the signed-in user |
| GET | `/api/account/dashboard` | Bearer token | Protected customer/account route |
| GET | `/api/admin/users` | Admin bearer token | Role-protected administration example |

Send API credentials as `Authorization: Bearer <token>`. Public registration always assigns `customer`; make admins through a trusted migration/admin workflow only.

For a browser deployment across different domains, set `CORS_ORIGIN` to the exact frontend origin. Use HTTPS, a managed secret store, database backups, and an external/shared rate-limit store for multi-instance production deployments.

## Landing page

The premium APEX landing page is implemented as reusable React components in `web/src/components`, driven by content arrays in `web/src/data.js`. It uses Framer Motion for reveal, hover, and hero parallax motion, with a responsive dark-luxury layout. The custom hero asset is stored locally at `web/src/assets/hero-racecar.png`.
