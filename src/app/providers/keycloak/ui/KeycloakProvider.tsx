import { useCallback, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';

import type { UserProfile } from '../../../../entities/session';
import { getUserProfileFromToken } from '../../../../entities/session';
import { initializeKeycloak, keycloak } from '../../../../shared/lib/keycloak';
import { KeycloakAuthContext } from '../model/context';

const TOKEN_MIN_VALIDITY_SECONDS = 60;
const TOKEN_REFRESH_INTERVAL_MS = 30_000;

type Props = {
  children: ReactNode;
};

export function KeycloakProvider({ children }: Props) {
  const [initialized, setInitialized] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [sessionError, setSessionError] = useState<string | null>(null);

  const syncSessionState = useCallback(() => {
    const isAuthenticated = Boolean(keycloak.authenticated);

    setAuthenticated(isAuthenticated);
    setProfile(isAuthenticated ? getUserProfileFromToken(keycloak.tokenParsed) : null);
  }, []);

  const handleExpiredSession = useCallback((message: string) => {
    keycloak.clearToken();
    setAuthenticated(false);
    setProfile(null);
    setSessionError(message);
  }, []);

  const refreshToken = useCallback(
    async (minValidity = TOKEN_MIN_VALIDITY_SECONDS) => {
      if (!keycloak.authenticated) {
        return false;
      }

      try {
        const refreshed = await keycloak.updateToken(minValidity);
        syncSessionState();
        setSessionError(null);

        return refreshed;
      } catch {
        handleExpiredSession('Session expired. Please sign in again.');
        return false;
      }
    },
    [handleExpiredSession, syncSessionState],
  );

  const login = useCallback(async () => {
    setSessionError(null);
    await keycloak.login();
  }, []);

  const logout = useCallback(async () => {
    setSessionError(null);
    await keycloak.logout({
      redirectUri: window.location.origin,
    });
  }, []);

  const hasRealmRole = useCallback((role: string) => {
    return keycloak.hasRealmRole(role);
  }, []);

  useEffect(() => {
    let mounted = true;

    keycloak.onAuthSuccess = syncSessionState;
    keycloak.onAuthRefreshSuccess = syncSessionState;
    keycloak.onAuthLogout = () => {
      setAuthenticated(false);
      setProfile(null);
    };
    keycloak.onTokenExpired = () => {
      void refreshToken(30);
    };

    initializeKeycloak()
      .then((isAuthenticated) => {
        if (!mounted) {
          return;
        }

        setAuthenticated(isAuthenticated);
        setProfile(isAuthenticated ? getUserProfileFromToken(keycloak.tokenParsed) : null);
        setInitialized(true);
      })
      .catch(() => {
        if (!mounted) {
          return;
        }

        setSessionError('Could not connect to Keycloak.');
        setInitialized(true);
      });

    return () => {
      mounted = false;
    };
  }, [refreshToken, syncSessionState]);

  useEffect(() => {
    if (!authenticated) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      void refreshToken();
    }, TOKEN_REFRESH_INTERVAL_MS);

    return () => window.clearInterval(intervalId);
  }, [authenticated, refreshToken]);

  const value = useMemo(
    () => ({
      initialized,
      authenticated,
      profile,
      sessionError,
      login,
      logout,
      hasRealmRole,
      refreshToken,
    }),
    [
      initialized,
      authenticated,
      profile,
      sessionError,
      login,
      logout,
      hasRealmRole,
      refreshToken,
    ],
  );

  return (
    <KeycloakAuthContext.Provider value={value}>
      {children}
    </KeycloakAuthContext.Provider>
  );
}
