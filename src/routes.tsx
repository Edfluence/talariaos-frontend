import { createBrowserRouter } from 'react-router';

import AuthenticatedLayout from './Layouts/Authenticated';
import GuestLayout from './Layouts/Guest';
import { Home, Login } from './Pages';

const routes = createBrowserRouter([
  {
    path: '/',
    element: <AuthenticatedLayout />,
    children: [
      {
        index: true,
        element: <Home />
      }
    ]
  },
  {
    path: '/',
    element: <GuestLayout />,
    children: [
      {
        path: 'login',
        element: <Login />
      }
    ]
  }
]);

export default routes;
