import { defineHandler, useRuntimeConfig } from 'nuxt/server';
import { cachedConfig } from '../utils/cache';
import { isProtectedRoute } from '../utils/routeProtection';
import { requireBasicAuth } from 'nitro/h3';

export default defineHandler(async (event) => {
  const route = event.url.pathname;

  if (isProtectedRoute(route)) {
    const { basicAuthPassword } = useRuntimeConfig();
    const config = await cachedConfig();
    const password = config?.adminPassword ?? basicAuthPassword;

    await requireBasicAuth(event, { password });
  }
});
