/**
 * Demo mode opens every portal without signing in, so the whole interface can
 * be walked through before the backend exists.
 *
 * It is OFF unless VITE_DEMO_MODE is exactly "true". Never enable it on the
 * production deployment: it switches off the route guards.
 */
export const DEMO_MODE = import.meta.env.VITE_DEMO_MODE === 'true'
