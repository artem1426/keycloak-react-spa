import { useContext } from 'react';

import { KeycloakAuthContext } from './context';

export function useKeycloakAuth() {
  const context = useContext(KeycloakAuthContext);

  if (!context) {
    throw new Error('useKeycloakAuth must be used inside KeycloakProvider');
  }

  return context;
}
