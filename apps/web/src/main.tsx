import { lazy, StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router';
import { AppProviders, AppShell } from './app/shell.js';
import { Home } from './features/home/index.js';
import { NotFound } from './features/not-found/index.js';
import './design/global.css';

/*
 * Only the home screen ships in the first bundle: it is the page a visitor
 * lands on, and Lighthouse measured most of the rest — the leads grid, the
 * dashboard, runs and settings — as unused JavaScript there. Every other
 * screen loads on first navigation instead, behind the shell's Suspense
 * fallback, which keeps the header in place while the chunk arrives.
 */
const LeadsScreen = lazy(() =>
  import('./features/leads/index.js').then((module) => ({ default: module.LeadsScreen })),
);
const DashboardScreen = lazy(() =>
  import('./features/dashboard/index.js').then((module) => ({ default: module.DashboardScreen })),
);
const RunsScreen = lazy(() =>
  import('./features/runs/index.js').then((module) => ({ default: module.RunsScreen })),
);
const SettingsScreen = lazy(() =>
  import('./features/settings/index.js').then((module) => ({ default: module.SettingsScreen })),
);

/**
 * Routes.
 *
 * Created once outside the React tree, which is what react-router's data mode
 * expects. The modal on `/leads` is driven by a query parameter rather than a
 * separate route, so a lead link is shareable and the browser back button
 * closes the modal rather than leaving the list.
 */
const router = createBrowserRouter([
  {
    path: '/',
    Component: AppShell,
    children: [
      { index: true, Component: Home },
      { path: 'leads', Component: LeadsScreen },
      { path: 'dashboard', Component: DashboardScreen },
      { path: 'runs', Component: RunsScreen },
      { path: 'settings', Component: SettingsScreen },
      { path: '*', Component: NotFound },
    ],
  },
]);

const container = document.getElementById('root');
if (container === null) {
  throw new Error('Missing #root element. Check index.html.');
}

createRoot(container).render(
  <StrictMode>
    <AppProviders>
      <RouterProvider router={router} />
    </AppProviders>
  </StrictMode>,
);
