# Resident interface

A hackathon prototype for a tablet installed in a resident's room in a nursing home (EHPAD). The project name has not been chosen yet. **“Ma chambre” is only the screen title, not a project name.** The application interface is in French.

The prototype uses Next.js App Router, TypeScript, Tailwind CSS and Lucide icons. All equipment, contacts and services use fictional data and local simulations.

## Requirements

- Node.js 22 or 24 LTS.
- npm, included with Node.js.
- Git to clone the repository.
- A modern browser. A landscape tablet is the main target; the reference sizes are 1280 × 800 and 1024 × 768.

No API key, account, database or environment file is required.

## Clone and install

```bash
git clone https://github.com/JSFougere/Hackathon-HopitalMoulins.git
cd Hackathon-HopitalMoulins
npm ci
```

Run all subsequent commands from this directory. `npm ci` installs the dependency versions recorded in `package-lock.json`.

## Run in development

```bash
npm run dev
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000). Changes to the source files update the development preview automatically.

Keep the terminal running while testing. Press **Ctrl+C** in that terminal to stop the server. Stop an existing server on port 3000 before switching between development and production previews.

The development server binds to this computer's loopback address, so it is only accessible from this computer. The service worker is registered only in production. To check the latest development changes after testing the production PWA, unregister the old service worker in the browser's developer tools or use a fresh browser profile.

## Build and run the production preview

```bash
npm run build
npm start
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000). The build exports the application to `out/` and generates its offline cache configuration. `npm start` serves this existing export; it does not rebuild the application. After changing the source, run `npm run build` again to update the production preview.

The project uses Webpack for development and production builds. This avoids the loopback connections between Turbopack worker processes that were blocked in the original development environment.

### Try offline mode and PWA installation

1. Build and start the production preview.
2. Load the application while online.
3. Open **Mon confort** and wait for the message confirming that offline mode is ready.
4. Disconnect the network or enable the browser's offline mode, then reload the page.
5. Try a room control or open a service. These interactions continue to work locally as simulations.

Compatible browsers can install the application as a PWA. Installation and service workers require HTTPS, except on localhost. To test on a separate tablet, use an HTTPS deployment; the `127.0.0.1` address on your computer is not accessible from another device.

Offline use requires a successful initial load and sufficient browser storage. Clearing site data removes the offline cache and saved preferences. Speech recognition may still require an Internet connection, depending on the browser.

## Available features

- **Lighting:** power and brightness controls in 20% steps.
- **Television:** power, volume and mute controls. Channel selection is left to the TV's physical remote control.
- **Blinds:** gradual movement, stop command and current position.
- **Temperature:** a simulated room reading and an adjustable target from 18 to 26 °C.
- **Caregiver call:** simulated request and cancellation, available on the home screen and in every service dialog.
- **Family:** fictional contacts, simulated audio/video calls, an illustrated album and a message read aloud using browser speech synthesis.
- **Meals:** three days of menus and a choice of main dish.
- **Activities:** a three-day schedule, simulated registration and a reminder on the home screen.
- **Bed:** simulated backrest and leg adjustments, plus preset positions.
- **Voice:** explicitly supported phrases, optional browser speech recognition and touch alternatives for every voice command.
- **Accessibility:** larger text, higher contrast, optional sound feedback, reduced motion and control over which secondary services appear on the home screen.

The resident profile (“Jeanne, room 204”), contacts, menus and activity schedule are fictional. The album uses local illustrations rather than real family photos. The room temperature reading stays at a fixed demonstration value; only the target temperature can be changed.

## Verification

```bash
npm test
npm run typecheck
npm run build
npm run test:e2e
```

- `npm test` runs the equipment, validation, preferences and voice-command tests.
- `npm run typecheck` checks TypeScript without generating output.
- `npm run build` creates the production export and offline cache configuration.
- `npm run test:e2e` runs Playwright browser tests against the production export. Build first; Playwright starts the preview server automatically when needed.

On Windows, browser tests use the installed Microsoft Edge browser by default. On Linux or macOS, you can install Playwright's Chromium and run the tests with:

```bash
npx playwright install chromium
CI=1 npm run test:e2e
```

Stop any existing preview server before using `CI=1`, which requires Playwright to start its own server. The optional `PLAYWRIGHT_CHANNEL` environment variable selects an installed browser, such as `chrome` or `msedge`.

GitHub Actions runs the checks on Ubuntu 24.04 using its preinstalled Chrome browser. The browser tests cover room controls, dialogs, simulated calls, preferences, offline reloads, tablet and phone layouts, and automated accessibility checks with axe. Automated checks do not replace testing with residents and healthcare professionals.

## Project structure

```text
src/app/                  Pages, styles and PWA manifest
src/components/           Room controls, services, dialogs and accessibility
src/lib/room.ts           Equipment state, validated commands and limits
src/lib/equipment.ts      Equipment adapter contract and local simulator
src/lib/preferences.ts    Validated, versioned local preferences
src/lib/use-room.ts       State orchestration, errors and action feedback
src/lib/voice.ts          Allowlist of supported voice phrases
src/lib/demo-data.ts      Fictional demonstration data
public/                   Local icons and illustrations
scripts/build-offline.mjs Production service worker generation
scripts/serve.mjs         Local production preview server
tests/                    Domain tests and browser journeys
docs/                     Architecture, limitations and demo walkthrough
```

UI components issue typed commands through an equipment adapter. The domain logic validates commands and enforces limits without mutating the previous state. A future API or MQTT gateway can replace the simulator; a real integration must wait for equipment acknowledgments and handle permissions, timeouts and unavailable devices.

## Optional Vercel deployment

Import the repository as a Next.js project, use `npm run build` as the build command and `out` as the output directory. The prototype needs no secrets or environment variables. `vercel.json` defines security headers and prevents long-lived HTTP caching of the service worker.

The repository workflows run checks only; they do not deploy the application automatically.

## Data and prototype limitations

This application does not control physical equipment or contact a caregiver, relative or real service. Calls, meal choices and activity registrations are simulations. The bed controls are for demonstration only. Real equipment integration requires separate safety validation and independent physical controls.

Only non-sensitive accessibility and display preferences are saved in `localStorage`. Equipment state, meal choices and registrations remain in memory and reset when the page is reloaded. Static application resources are stored in the PWA cache.

The application includes no medical records, real personal data, authentication, analytics or backend database. Simulated family calls do not activate the camera or microphone. Voice recognition activates the microphone only when explicitly requested and may use an external browser service; the application does not keep audio recordings.

The staff, family, management and technical interfaces, AI, RPA, VR and budgeting are outside the current MVP.

Additional documentation is currently in French: [architecture and security decisions](docs/architecture.md) and [demo walkthrough](docs/demo.md).
