export const keycloakConfig = {
  url: import.meta.env.VITE_KEYCLOAK_URL ?? 'http://localhost:8080',
  realm: import.meta.env.VITE_KEYCLOAK_REALM ?? 'demo',
  clientId: import.meta.env.VITE_KEYCLOAK_CLIENT_ID ?? 'react-spa',
  requiredRealmRole: import.meta.env.VITE_REQUIRED_REALM_ROLE ?? 'app-user',
} as const;
