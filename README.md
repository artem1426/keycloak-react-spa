# Keycloak React SPA

Small React + TypeScript + Vite SPA with Keycloak authentication via
`keycloak-js`, Authorization Code Flow, and PKCE.

## Quick Start

```bash
npm install
cp .env.example .env
npm run dev
```

For a full local quality check:

```bash
npm run check
```

## Keycloak Parameters

Configure the app through `.env`:

```env
VITE_KEYCLOAK_URL=http://localhost:8080
VITE_KEYCLOAK_REALM=demo
VITE_KEYCLOAK_CLIENT_ID=react-spa
VITE_REQUIRED_REALM_ROLE=app-user
```

Recommended Keycloak client settings:

- Client type: Public
- Standard flow: Enabled
- PKCE: S256
- Valid redirect URI: `http://127.0.0.1:5173/*`
- Web origin: `http://127.0.0.1:5173`

After login, the app displays the user name, email, username, and realm roles
parsed from the access token. The `/protected` route is available only for users
with the realm role configured in `VITE_REQUIRED_REALM_ROLE`.

## Project Structure

```text
src/app       app routes and providers
src/pages     route-level screens
src/widgets   layout-level UI
src/features  user actions, such as auth buttons
src/entities  domain models, such as session profile
src/shared    config, libraries, styles, reusable UI
```

## Git Checklist

Before pushing:

```bash
npm run check
git status
```
