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

| Package            | Version | Why                               |
| ------------------ | ------- | --------------------------------- |
| typescript         | 6.0.3   | Type checking                     |
| @types/react       | 19.3.4  | Types                             |
| @types/jest        | 30.0.0  | Types (aligned with Expo SDK 58)  |
| jest               | 30.5.2  | Test runner (aligned with SDK 58) |
| jest-expo          | 58.0.18 | Expo Jest preset                  |
| eslint             | 9.39.5  | Linting                           |
| eslint-config-expo | 58.0.4  | Expo lint rules                   |
| prettier           | 3.10.3  | Formatting                        |

## Deliberately not installed

Supabase SDK, state management, UI kits, web support, animation and gesture libraries. Add each only when a feature needs it, using `npx expo install`.

## Known audit findings (30 December 2026)

After aligning `jest` (`~30.5.2`) and `@types/jest` (`30.0.0`) with Expo SDK 58 (`npx expo install --check` passes with no outdated dependencies and no `jest-watch-typeahead` peer warnings):

- `npm audit` reported **24 findings** (`20 moderate`, `4 high`) across transitive dependencies, all rolling up from **5 root advisories** in 3 packages:
  - **`minimatch` (`7.0.0 - 11.0.7`, moderate, prod + dev):** `GHSA-g3hv-75wg-m249`, `GHSA-c859-jr93-m5j4` via `@expo/fingerprint` in `expo` (and nested in Jest). Suggested forced fix downgrades `expo` to `52.0.49` (breaking — not applied).
  - **`glob` (`9.0.0 - 13.0.7`, moderate, dev-only):** `GHSA-3g3m-2fjr-6pw4`, `GHSA-qxr8-q827-836c` via `test-exclude` / `babel-plugin-istanbul` / Jest 30.
  - **`parse5` (`7.0.0 - 8.1.0`, high, dev-only):** `GHSA-wp8c-jm64-5g84` via `jsdom` / `@types/jsdom` / `jest-environment-jsdom` / `jest-expo`. Suggested forced fix downgrades `jest-expo` to `47.0.1` (breaking — not applied).
- `npm audit --omit=dev` reported **3 moderate** (`minimatch` via `@expo/fingerprint` in `expo`) and **0 high / 0 critical** in production dependencies.
- None of these 3 packages are directly imported by application runtime code. Re-check after Expo SDK 58 patch releases.
- Note: `@parcel/watcher@2.6.0` emits an npm `allowScripts` warning for its native install script (`node-gyp rebuild`); it is a transitive dev/bundler dependency.
