import {
  Alert,
  Button,
  Card,
  CardBody,
  CardTitle,
  DescriptionList,
  DescriptionListDescription,
  DescriptionListGroup,
  DescriptionListTerm,
  Label,
  PageSection,
  Split,
  SplitItem,
} from '@patternfly/react-core';
import { LockIcon } from '@patternfly/react-icons';
import { Link } from 'react-router-dom';

import { useKeycloakAuth } from '../../../app/providers/keycloak';
import { AuthActions } from '../../../features/auth';
import { keycloakConfig } from '../../../shared/config/keycloak';
import { FullPageLoader } from '../../../shared/ui/FullPageLoader';

export function HomePage() {
  const { authenticated, initialized, profile, sessionError } = useKeycloakAuth();

  if (!initialized) {
    return <FullPageLoader />;
  }

  return (
    <PageSection>
      <div className="page-grid">
        <Card>
          <CardTitle>Keycloak SPA</CardTitle>
          <CardBody>
            <div className="stack">
              {sessionError && (
                <Alert title={sessionError} type="danger" isInline />
              )}

              <p className="muted">
                Authorization Code Flow + PKCE, silent check-sso, and access
                token refresh before expiration.
              </p>

              <Split hasGutter>
                <SplitItem>
                  <AuthActions />
                </SplitItem>
                <SplitItem>
                  <Button
                    component={(props) => <Link {...props} to="/protected" />}
                    icon={<LockIcon />}
                    variant="tertiary"
                  >
                    Protected route
                  </Button>
                </SplitItem>
              </Split>
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardTitle>Profile</CardTitle>
          <CardBody>
            {!authenticated || !profile ? (
              <p className="muted">Sign in to see token-derived user data.</p>
            ) : (
              <DescriptionList isHorizontal>
                <DescriptionListGroup>
                  <DescriptionListTerm>Name</DescriptionListTerm>
                  <DescriptionListDescription>
                    {profile.name}
                  </DescriptionListDescription>
                </DescriptionListGroup>
                <DescriptionListGroup>
                  <DescriptionListTerm>Email</DescriptionListTerm>
                  <DescriptionListDescription>
                    {profile.email}
                  </DescriptionListDescription>
                </DescriptionListGroup>
                <DescriptionListGroup>
                  <DescriptionListTerm>Username</DescriptionListTerm>
                  <DescriptionListDescription>
                    {profile.username}
                  </DescriptionListDescription>
                </DescriptionListGroup>
                <DescriptionListGroup>
                  <DescriptionListTerm>Realm roles</DescriptionListTerm>
                  <DescriptionListDescription>
                    <div className="role-list">
                      {profile.roles.length > 0 ? (
                        profile.roles.map((role) => (
                          <Label key={role} color="blue">
                            {role}
                          </Label>
                        ))
                      ) : (
                        <span className="muted">No roles</span>
                      )}
                    </div>
                  </DescriptionListDescription>
                </DescriptionListGroup>
              </DescriptionList>
            )}
          </CardBody>
        </Card>

        <Card>
          <CardTitle>Access</CardTitle>
          <CardBody>
            <p className="muted">
              The protected route requires the realm role{' '}
              <strong>{keycloakConfig.requiredRealmRole}</strong>.
            </p>
          </CardBody>
        </Card>
      </div>
    </PageSection>
  );
}
