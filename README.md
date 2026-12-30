# Friend App

Android-first social discovery and friend-finding app. **This is the project foundation only.** It shows one placeholder screen. There is no authentication, database, backend connection, or social feature.

## Stack

Expo SDK 58, React Native 0.88, React 19, TypeScript 6, Expo Router. Supabase is planned but not installed.

## Windows setup

1. Install [Node.js](https://nodejs.org) 22.13 or newer (LTS). npm is included.
2. Extract the ZIP to a short path such as `C:\dev\friend-app`. Deep or OneDrive-synced folders can cause path-length and file-locking problems.
3. Open PowerShell in that folder:

```powershell
node -v
npm ci
npm run check
npm start
```

`npm ci` installs exactly what `package-lock.json` records.

## Running on Android

**Option A: physical phone with Expo Go.** Run `npm start` and scan the QR code. The phone and PC must be on the same network (or run `npx expo start --tunnel`). Expo Go supports only particular SDK versions; if it reports that SDK 58 is unsupported, use option B.

**Option B: emulator.** Install Android Studio, create a virtual device in Device Manager, set `ANDROID_HOME` (usually `%LOCALAPPDATA%\Android\Sdk`), and add `platform-tools` to `PATH`. Start the emulator, then run `npm run android`.

A local native build (`npx expo run:android`) also needs a JDK supported by the React Native version. See the Expo documentation for the current requirement. The Android package identifier is set to `com.rogue213ss.nook` in `app.json` (`android.package`).

### Android development environment checklist (Windows)

- **JDK** installed and `java` available on `PATH` (for Gradle / native Android builds).
- **Android Studio** with Android SDK, build tools, and a configured virtual device (or physical device with USB debugging).
- **`ANDROID_HOME`** environment variable set (typically `%LOCALAPPDATA%\Android\Sdk`).
- **`%ANDROID_HOME%\platform-tools`** added to `PATH` so `adb` is available.
- **Note (30 December 2026 handover machine):** JDK, Android Studio, Android SDK, `ANDROID_HOME`, and `adb` are not currently installed on this workstation. JavaScript/TypeScript checks and Expo Go work without them, but local emulator and `npx expo run:android` builds require installing these tools (or using cloud builds via EAS once configured).

## Environment variables

Nothing is required to run the app. When backend work begins:

```powershell
Copy-Item .env.example .env
```

`EXPO_PUBLIC_` values are bundled into the app and are **public**. Never add a Supabase secret or `service_role` key. Restart with `npx expo start --clear` after changing `.env`.

## Scripts

| Command                           | Purpose                            |
| --------------------------------- | ---------------------------------- |
| `npm start`                       | Start the Metro development server |
| `npm run android`                 | Start and open on Android          |
| `npm run typecheck`               | TypeScript check                   |
| `npm run lint`                    | ESLint, no warnings allowed        |
| `npm run format` / `format:check` | Prettier                           |
| `npm test`                        | Jest                               |
| `npm run check`                   | All checks above, in order         |

Do not run `npm audit fix --force`. npm currently suggests downgrading Expo to an old SDK. See `DEPENDENCIES.md`.

## Placeholder assets

The icons and splash image in `assets/images` come from the Expo template. Replace them before release.

## More

- `ARCHITECTURE.md`: structure, conventions, age policy
- `DEPENDENCIES.md`: dependency inventory
- `docs/`: decisions, security requirements, threat model, testing, workflow, engineering standards, audit
