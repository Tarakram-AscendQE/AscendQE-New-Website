import { defineReactSsgConfig } from 'vite-plugin-react-ssg';
import { routes } from './src/routes/index';
import type { RouteObject } from 'react-router-dom';
import pageSeo from './src/data/pageSeo.json';

const prerenderRoutes: RouteObject[] = routes.flatMap((route) => {
  if (route.path !== '/') return [];

  return [
    {
      ...route,
      children: route.children?.filter(
        (child) => child.index || (child.path && `/${child.path}` in pageSeo),
      ),
    },
  ];
});

export default defineReactSsgConfig({
  history: 'browser',
  origin: 'https://ascendqe.com',
  routes: prerenderRoutes,
});