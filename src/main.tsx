import '@patternfly/react-core/dist/styles/base.css';
import './shared/styles/global.css';

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

import { App } from './app/App';
import { KeycloakProvider } from './app/providers/keycloak';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <KeycloakProvider>
        <App />
      </KeycloakProvider>
    </BrowserRouter>
  </StrictMode>,
);
