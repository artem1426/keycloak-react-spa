import {
  Masthead,
  MastheadBrand,
  MastheadContent,
  MastheadMain,
  Nav,
  NavItem,
  NavList,
  Page,
  PageSidebar,
  PageSidebarBody,
  Toolbar,
  ToolbarContent,
  ToolbarItem,
} from '@patternfly/react-core';
import type { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';

import { AuthActions } from '../../../features/auth';

type Props = {
  children: ReactNode;
};

export function PageShell({ children }: Props) {
  const { pathname } = useLocation();

  const header = (
    <Masthead>
      <MastheadMain>
        <MastheadBrand>Keycloak React SPA</MastheadBrand>
      </MastheadMain>
      <MastheadContent>
        <Toolbar>
          <ToolbarContent>
            <ToolbarItem align={{ default: 'alignEnd' }}>
              <AuthActions />
            </ToolbarItem>
          </ToolbarContent>
        </Toolbar>
      </MastheadContent>
    </Masthead>
  );

  const sidebar = (
    <PageSidebar>
      <PageSidebarBody>
        <Nav>
          <NavList>
            <NavItem isActive={pathname === '/'}>
              <Link to="/">Home</Link>
            </NavItem>
            <NavItem isActive={pathname === '/protected'}>
              <Link to="/protected">Protected</Link>
            </NavItem>
          </NavList>
        </Nav>
      </PageSidebarBody>
    </PageSidebar>
  );

  return (
    <Page masthead={header} sidebar={sidebar}>
      {children}
    </Page>
  );
}
