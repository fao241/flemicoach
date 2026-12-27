// The pinned official browser SDK is served from this site (see vendor/supabase-js.version.json).
const createClient = window.supabase && window.supabase.createClient;
if (typeof createClient !== 'function') throw new Error('SDK Supabase indisponible.');
import { CONFIG } from './config.js';

export function isConfigured() {
  return Boolean(
    CONFIG.SUPABASE_URL &&
    CONFIG.SUPABASE_PUBLISHABLE_KEY &&
    !CONFIG.SUPABASE_URL.includes('YOUR_PROJECT') &&
    !CONFIG.SUPABASE_PUBLISHABLE_KEY.includes('YOUR_KEY')
  );
}

export const supabase = isConfigured()
  ? createClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_PUBLISHABLE_KEY, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true
      }
    })
  : null;

export { CONFIG };
