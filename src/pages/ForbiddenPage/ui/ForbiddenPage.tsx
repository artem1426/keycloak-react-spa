import { Button, Card, CardBody, CardTitle, PageSection } from '@patternfly/react-core';
import { Link } from 'react-router-dom';

import { keycloakConfig } from '../../../shared/config/keycloak';

export function ForbiddenPage() {
  return (
    <PageSection>
      <Card>
        <CardTitle>Access denied</CardTitle>
        <CardBody>
          <div className="stack">
            <p>
              Access requires the realm role{' '}
              <strong>{keycloakConfig.requiredRealmRole}</strong>.
            </p>
            <Button component={(props) => <Link {...props} to="/" />}>
              Back home
            </Button>
          </div>
        </CardBody>
      </Card>
    </PageSection>
  );
}
