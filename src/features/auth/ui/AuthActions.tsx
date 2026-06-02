import { Button } from '@patternfly/react-core';
import { SignInAltIcon, SignOutAltIcon } from '@patternfly/react-icons';

import { useKeycloakAuth } from '../../../app/providers/keycloak';

export function AuthActions() {
  const { authenticated, initialized, login, logout } = useKeycloakAuth();

  if (!initialized) {
    return null;
  }

  if (!authenticated) {
    return (
      <Button icon={<SignInAltIcon />} onClick={() => void login()}>
        Login
      </Button>
    );
  }

  return (
    <Button
      icon={<SignOutAltIcon />}
      onClick={() => void logout()}
      variant="secondary"
    >
      Logout
    </Button>
  );
}
