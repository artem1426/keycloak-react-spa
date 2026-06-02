import { Navigate, useLocation } from 'react-router-dom';
import type { ReactNode } from 'react';

import { useKeycloakAuth } from '../providers/keycloak';
import { keycloakConfig } from '../../shared/config/keycloak';
import { FullPageLoader } from '../../shared/ui/FullPageLoader';

type Props = {
  children: ReactNode;
};

export function ProtectedRoute({ children }: Props) {
  const location = useLocation();
  const { authenticated, hasRealmRole, initialized } = useKeycloakAuth();

  if (!initialized) {
    return <FullPageLoader />;
  }

  if (!authenticated) {
    return <Navigate to="/" replace state={{ from: location }} />;
  }

  if (!hasRealmRole(keycloakConfig.requiredRealmRole)) {
    return <Navigate to="/forbidden" replace />;
  }

  return children;
}
