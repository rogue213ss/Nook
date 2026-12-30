import { supabaseEnv } from '@/shared/config/env';

/**
 * Placeholder for the Supabase integration. The SDK is intentionally not installed and no client
 * is created. When backend work begins, this module becomes the only place that creates it.
 */
export const isSupabaseConfigured = supabaseEnv !== null;
