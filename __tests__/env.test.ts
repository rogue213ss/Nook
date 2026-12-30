import { parseSupabaseEnv } from '@/shared/config/env';

describe('parseSupabaseEnv', () => {
  it('returns null while either value is missing or blank', () => {
    expect(parseSupabaseEnv(undefined, undefined)).toBeNull();
    expect(parseSupabaseEnv('https://example.invalid', '   ')).toBeNull();
    expect(parseSupabaseEnv('', 'key')).toBeNull();
  });

  it('returns trimmed values when both are present', () => {
    expect(parseSupabaseEnv(' https://example.invalid ', ' key ')).toEqual({
      url: 'https://example.invalid',
      publishableKey: 'key',
    });
  });
});
