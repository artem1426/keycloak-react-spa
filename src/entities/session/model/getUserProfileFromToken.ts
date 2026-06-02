import type Keycloak from 'keycloak-js';

import type { UserProfile } from './types';

type AppToken = Keycloak.KeycloakTokenParsed & {
  email?: string;
  name?: string;
  preferred_username?: string;
  realm_access?: {
    roles?: string[];
  };
};

export function getUserProfileFromToken(
  token: Keycloak.KeycloakTokenParsed | undefined,
): UserProfile {
  const parsedToken = (token ?? {}) as AppToken;
  const username = parsedToken.preferred_username ?? 'unknown';

  return {
    name: parsedToken.name ?? username,
    email: parsedToken.email ?? 'Email is not provided',
    username,
    roles: parsedToken.realm_access?.roles ?? [],
  };
}
