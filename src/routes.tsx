import { createBrowserRouter, Navigate } from 'react-router';

import GuestRoute from '@/Components/Guards/GuestRoute';
import ProtectedRoute from '@/Components/Guards/ProtectedRoute';
import Placeholder from '@/Components/Placeholder';
import AppShell from '@/Layouts/AppShell';
import Guest from '@/Layouts/Guest';
import { Login } from '@/Pages';

import RequireAgency from './Components/Guards/RequireAgency';
import RequireClientOrEndUser from './Components/Guards/RequireClientOrEndUser';
import RequireClientSlugMatch from './Components/Guards/RequireClientSlugMatch';
import RoleBasedRedirect from './Components/Guards/RoleBasedRedirect';

const paths = {
  root: '/',
  login: '/login',
  admin: '/admin',
  adminClients: '/admin/clients',
  adminProjects: '/admin/projects',
  adminUsers: '/admin/users',
  adminReports: '/admin/reports',
  adminTargets: '/admin/targets',
  client: {
    root: '/c/:clientSlug',
    reports: 'reports',
    triage: 'triage',
    portal: 'portal'
  },
  notFound: '*'
};

const router = createBrowserRouter([
  {
    element: <GuestRoute />,
    children: [{ element: <Guest />, children: [{ path: paths.login, element: <Login /> }] }]
  },
  {
    element: <ProtectedRoute />,
    children: [
      { path: paths.root, element: <RoleBasedRedirect /> },
      {
        element: <RequireAgency />,
        children: [
          {
            element: <AppShell />,
            children: [
              { path: paths.admin, element: <Placeholder title="Admin Dashboard" subtitle="Overview — Phase 4" /> },
              { path: paths.adminClients, element: <Placeholder title="Clients" subtitle="Phase 5" /> },
              { path: paths.adminProjects, element: <Placeholder title="Projects" subtitle="Phase 5" /> },
              { path: paths.adminUsers, element: <Placeholder title="Users" subtitle="Phase 5" /> },
              { path: paths.adminReports, element: <Placeholder title="Reports" subtitle="Phase 5" /> },
              { path: paths.adminTargets, element: <Placeholder title="External Targets" subtitle="Phase 6" /> }
            ]
          }
        ]
      },
      {
        element: <RequireClientOrEndUser />,
        children: [
          {
            path: paths.client.root,
            element: <RequireClientSlugMatch />,
            children: [
              {
                element: <AppShell />,
                children: [
                  { index: true, element: <Placeholder title="Dashboard" subtitle="Client overview — Phase 4" /> },
                  { path: paths.client.reports, element: <Placeholder title="Reports" subtitle="Phase 4" /> },
                  { path: paths.client.triage, element: <Placeholder title="Triage" subtitle="Phase 5" /> },
                  { path: paths.client.portal, element: <Placeholder title="Mis reportes" subtitle="Phase 4" /> }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  { path: paths.notFound, element: <Navigate to={paths.root} replace /> }
]);

export default router;
