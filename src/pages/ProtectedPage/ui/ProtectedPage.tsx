import { Card, CardBody, CardTitle, PageSection } from '@patternfly/react-core';

export function ProtectedPage() {
  return (
    <PageSection>
      <Card>
        <CardTitle>Protected route</CardTitle>
        <CardBody>
          Access granted: the user has the required realm role.
        </CardBody>
      </Card>
    </PageSection>
  );
}
