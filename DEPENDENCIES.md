# Dependency inventory

Versions are those resolved in `package-lock.json` on 30 December 2026.

## Runtime

| Package                        | Version | Why                                           |
| ------------------------------ | ------- | --------------------------------------------- |
| expo                           | 58.1.5  | SDK                                           |
| react                          | 19.3.0  | UI library                                    |
| react-native                   | 0.88.2  | Native runtime                                |
| expo-router                    | 58.1.2  | File-based navigation                         |
| expo-constants                 | 58.0.16 | Required by Expo Router                       |
| expo-linking                   | 58.0.18 | Required by Expo Router (deep links)          |
| react-native-safe-area-context | 5.11.1  | Safe areas; required by Expo Router           |
| react-native-screens           | 4.31.0  | Native screens; required by Expo Router       |
| expo-splash-screen             | 58.0.16 | Splash screen configuration                   |
| expo-status-bar                | 58.0.6  | Status bar style                              |
| expo-system-ui                 | 58.0.7  | Applies light/dark interface style on Android |

## Development

| Package            | Version | Why              |
| ------------------ | ------- | ---------------- |
| typescript         | 6.0.3   | Type checking    |
| @types/react       | 19.3.4  | Types            |
| @types/jest        | 29.5.14 | Types            |
| jest               | 29.7.0  | Test runner      |
| jest-expo          | 58.0.18 | Expo Jest preset |
| eslint             | 9.39.5  | Linting          |
| eslint-config-expo | 58.0.4  | Expo lint rules  |
| prettier           | 3.10.3  | Formatting       |

## Deliberately not installed

Supabase SDK, state management, UI kits, web support, animation and gesture libraries. Add each only when a feature needs it, using `npx expo install`.

## Known audit findings (30 December 2026)

`npm audit` reported 15 findings (11 moderate, 4 high), in transitive packages. `npm audit --omit=dev` reported 3 moderate (`minimatch` via `@expo/fingerprint` in `expo`). The suggested forced fix downgrades Expo and was not applied. Re-check after Expo patch releases.
