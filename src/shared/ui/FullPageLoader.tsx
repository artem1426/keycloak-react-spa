import { Bullseye, Spinner } from '@patternfly/react-core';

export function FullPageLoader() {
  return (
    <Bullseye className="full-page-loader">
      <Spinner size="xl" />
    </Bullseye>
  );
}
