import { createBrowserRouter, Navigate } from 'react-router';

import GuestRoute from '@/Components/Guards/GuestRoute';
import ProtectedRoute from '@/Components/Guards/ProtectedRoute';
import AppShell from '@/Layouts/AppShell';
import Guest from '@/Layouts/Guest';
import {
  AdminDashboard,
  Login,
  MagicLinkRequest,
  MagicLinkConsume,
  UsersCreate,
  UsersEdit,
  UsersList,
  ReportsCreate,
  ReportsDetail,
  ReportsList,
  ClientsList,
  ClientsCreate,
  ClientsEdit,
  ProjectsCreate,
  ProjectsEdit,
  ProjectsList,
  ExternalTargets,
  ReportsTriage,
  SettingsOllama
} from '@/Pages';

import ClientIndex from './Components/Guards/ClientIndex';
import RequireAgency from './Components/Guards/RequireAgency';
import RequireClient from './Components/Guards/RequireClient';
import RequireClientOrEndUser from './Components/Guards/RequireClientOrEndUser';
import RequireClientSlugMatch from './Components/Guards/RequireClientSlugMatch';
import RoleBasedRedirect from './Components/Guards/RoleBasedRedirect';

export const paths = {
  root: '/',
  login: '/login',
  magicLinkRequest: '/auth/magic-link',
  magicLinkConsume: '/auth/magic-link/consume',
  admin: '/admin',
  adminClients: '/admin/clients',
  adminProjects: '/admin/projects',
  adminUsers: '/admin/users',
  adminReports: '/admin/reports',
  adminTargets: '/admin/targets',
  adminSettingsOllama: '/admin/settings/ollama',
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
    children: [
      {
        element: <Guest />,
        children: [
          { path: paths.login, element: <Login /> },
          { path: paths.magicLinkRequest, element: <MagicLinkRequest /> },
          { path: paths.magicLinkConsume, element: <MagicLinkConsume /> }
        ]
      }
    ]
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
              { path: paths.admin, element: <AdminDashboard /> },
              { path: paths.adminClients, element: <ClientsList /> },
              { path: `${paths.adminClients}/create`, element: <ClientsCreate /> },
              { path: `${paths.adminClients}/:clientId`, element: <ClientsEdit /> },
              { path: paths.adminProjects, element: <ProjectsList /> },
              { path: `${paths.adminProjects}/create`, element: <ProjectsCreate /> },
              { path: `${paths.adminProjects}/:projectId`, element: <ProjectsEdit /> },
              { path: paths.adminUsers, element: <UsersList /> },
              { path: `${paths.adminUsers}/create`, element: <UsersCreate /> },
              { path: `${paths.adminUsers}/:userId`, element: <UsersEdit /> },
              { path: paths.adminReports, element: <ReportsList /> },
              { path: `${paths.adminReports}/create`, element: <ReportsCreate /> },
              { path: `${paths.adminReports}/:reportId`, element: <ReportsDetail /> },
              { path: paths.adminTargets, element: <ExternalTargets /> },
              { path: paths.adminSettingsOllama, element: <SettingsOllama /> }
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
                  { index: true, element: <ClientIndex /> },
                  { path: paths.client.reports, element: <ReportsList /> },
                  { path: `${paths.client.reports}/create`, element: <ReportsCreate /> },
                  { path: `${paths.client.reports}/:reportId`, element: <ReportsDetail /> },
                  {
                    element: <RequireClient />,
                    children: [{ path: paths.client.triage, element: <ReportsTriage /> }]
                  },
                  { path: paths.client.portal, element: <Navigate to="../reports" replace /> }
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
