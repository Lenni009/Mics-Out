import { defineHandler, useRuntimeConfig } from 'nuxt/server';
import { isProtectedRoute } from '../utils/routeProtection';
import { requireBasicAuth } from 'nitro/h3';

export default defineHandler(async (event) => {
  const route = event.url.pathname;
  const { basicAuthPassword } = useRuntimeConfig();

  if (isProtectedRoute(route)) {
    await requireBasicAuth(event, { password: basicAuthPassword });
  }
});
