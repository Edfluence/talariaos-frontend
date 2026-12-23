import { createBrowserRouter, Navigate } from 'react-router';

import GuestRoute from '@/Components/Routes/GuestRoute';
import ProtectedRoute from '@/Components/Routes/ProtectedRoute';
import Authenticated from '@/Layouts/Authenticated';
import Guest from '@/Layouts/Guest';
import { Home, Login } from '@/Pages';

export const router = createBrowserRouter([
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <Authenticated />,
        children: [
          {
            path: '/',
            element: <Home />
          }
        ]
      }
    ]
  },
  {
    element: <GuestRoute />,
    children: [
      {
        element: <Guest />,
        children: [
          {
            path: '/login',
            element: <Login />
          }
        ]
      }
    ]
  },
  {
    path: '*',
    element: <Navigate to="/" replace />
  }
]);
