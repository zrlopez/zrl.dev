import { index, type RouteConfig } from '@react-router/dev/routes';
import { flatRoutes } from '@react-router/fs-routes';

export default [
  index('routes/home/route.js'),
  ...(await flatRoutes({ ignoredRouteFiles: ['home/**'] })),
] satisfies RouteConfig;
