import { protectedRoutes } from '../variables/protectedRoutes';

export const isProtectedRoute = (route: string) =>
  protectedRoutes.some((protectedRoute) => route.startsWith(protectedRoute));
