import { createBrowserRouter, Navigate } from 'react-router';
import Portfolio from './components/portfolio/Portfolio';
import TEAM from './const/team';
import AppLayout from './components/AppLayout/AppLayout';
import App from './App';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
  },
  {
    path: '/portfolio',
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: (
          <Navigate
            to={`/portfolio/${TEAM.SHIVAM}`}
            replace
          />
        ),
      },
      {
        path: ':teamMemberName',
        element: <Portfolio />,
      },
    ],
  },
  {
    path: '*',
    element: (
      <Navigate
        to="/"
        replace
      />
    ),
  },
]);

export default router;
