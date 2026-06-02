import { createContext } from 'react';

import type { UserProfile } from '../../../../entities/session';

export type KeycloakAuthContextValue = {
  initialized: boolean;
  authenticated: boolean;
  profile: UserProfile | null;
  sessionError: string | null;
  login: () => Promise<void>;
  logout: () => Promise<void>;
  hasRealmRole: (role: string) => boolean;
  refreshToken: (minValidity?: number) => Promise<boolean>;
};

export const KeycloakAuthContext =
  createContext<KeycloakAuthContextValue | null>(null);
