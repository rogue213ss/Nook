export type SupabaseEnv = { url: string; publishableKey: string };

/**
 * Returns the Supabase settings when both values are present, or null while the backend is not
 * configured. Missing values are a valid state at this stage, so this function does not throw.
 */
export function parseSupabaseEnv(
  url: string | undefined,
  publishableKey: string | undefined,
): SupabaseEnv | null {
  const trimmedUrl = url?.trim();
  const trimmedKey = publishableKey?.trim();
  return trimmedUrl && trimmedKey ? { url: trimmedUrl, publishableKey: trimmedKey } : null;
}

// Expo inlines EXPO_PUBLIC_ variables only when they are referenced statically like this.
export const supabaseEnv = parseSupabaseEnv(
  process.env.EXPO_PUBLIC_SUPABASE_URL,
  process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
);
