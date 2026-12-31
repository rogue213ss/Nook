import { Platform, useColorScheme } from 'react-native';

export const colors = {
  light: {
    // Distinct Morning Botanical light identity (not inverted dark mode)
    background: '#E8ECE6',
    obsidian: '#DCE2DA',
    surface: '#F4F6F2',
    surfaceRaised: '#FAFBF8',
    surfaceIndigo: '#EAE6F2',
    surfaceEmber: '#F4ECE2',
    surfaceHud: '#F2F5F0',
    border: 'rgba(23, 37, 34, 0.16)',
    borderHighlight: 'rgba(255, 255, 255, 0.72)',
    borderAccent: '#2C5A4C',
    borderAmethyst: '#5B4A94',
    borderEmber: '#9B6B3B',
    text: '#14201D',
    muted: '#4A5B56',
    mutedIndigo: '#544872',
    accent: '#2C5A4C',
    accentSoft: '#D5E4DC',
    accentText: '#1A3E33',
    accentOnSolid: '#F4F6F2',
    amethyst: '#5B4A94',
    amethystSoft: '#E3DCF0',
    amethystText: '#3A2E66',
    ember: '#9B6B3B',
    emberSoft: '#EFE1CF',
    emberText: '#5F3F1F',
    moonlight: '#2D3A36',
    danger: '#B42318',
  },
  dark: {
    // Abyssal Garden (75% dark env / 15% depth / 7% atmosphere / 3% highlight)
    background: '#0C1715', // Deep Forest
    obsidian: '#080B0D', // Obsidian
    surface: '#10251F', // Black Emerald
    surfaceRaised: '#153129',
    surfaceIndigo: '#17172A', // Midnight Indigo
    surfaceEmber: '#1F1711',
    surfaceHud: '#0C1614',
    border: 'rgba(213, 217, 208, 0.12)',
    borderHighlight: 'rgba(213, 217, 208, 0.16)',
    borderAccent: 'rgba(181, 213, 138, 0.48)', // Firefly rim
    borderAmethyst: 'rgba(113, 98, 143, 0.62)', // Muted Amethyst rim
    borderEmber: 'rgba(199, 154, 107, 0.56)',
    text: '#D5D9D0', // Moonlight
    muted: '#89958F', // Mist
    mutedIndigo: '#B5ACC8',
    accent: '#B5D58A', // Firefly
    accentSoft: '#142E26',
    accentText: '#DCECC4',
    accentOnSolid: '#080B0D',
    amethyst: '#71628F', // Muted Amethyst
    amethystSoft: '#221F38',
    amethystText: '#DDD8EB',
    ember: '#C79A6B',
    emberSoft: '#2A1F16',
    emberText: '#EAD4B8',
    moonlight: '#D5D9D0',
    danger: '#F97066',
  },
} as const;

export type ThemeColors = (typeof colors)['light'] | (typeof colors)['dark'];

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const radii = {
  sm: 9,
  md: 14,
  lg: 18,
  xl: 26,
  full: 9999,
} as const;

export const shadows = {
  card: Platform.select({
    android: { elevation: 6 },
    ios: {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.55,
      shadowRadius: 16,
    },
    default: {},
  }),
  button: Platform.select({
    android: { elevation: 4 },
    ios: {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 5 },
      shadowOpacity: 0.5,
      shadowRadius: 10,
    },
    default: {},
  }),
  orb: Platform.select({
    android: { elevation: 8 },
    ios: {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.65,
      shadowRadius: 18,
    },
    default: {},
  }),
} as const;

const displayFont = Platform.select({
  android: 'serif',
  ios: 'Georgia',
  default: 'Georgia',
});

export const typography = {
  wordmark: {
    fontFamily: displayFont,
    fontSize: 23,
    fontWeight: '700' as const,
    lineHeight: 29,
    letterSpacing: 5,
  },
  title: { fontFamily: displayFont, fontSize: 22, fontWeight: '700' as const, lineHeight: 28 },
  heading: { fontSize: 18, fontWeight: '600' as const, lineHeight: 24 },
  body: { fontSize: 15, fontWeight: '400' as const, lineHeight: 22 },
  label: {
    fontSize: 12.5,
    fontWeight: '700' as const,
    lineHeight: 17,
    letterSpacing: 0.8,
  },
  caption: { fontSize: 11.5, fontWeight: '500' as const, lineHeight: 16 },
  eyebrow: {
    fontSize: 10,
    fontWeight: '700' as const,
    lineHeight: 14,
    letterSpacing: 2,
  },
} as const;

export function useTheme() {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  return {
    scheme,
    colors: colors[scheme],
    spacing,
    radii,
    shadows,
    typography,
  };
}
