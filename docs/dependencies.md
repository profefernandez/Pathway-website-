# Dependency decisions

The initial repository had no `package.json`, lockfile, app, or test tools. The app configuration was generated with the official `create-vite` React/TypeScript template, preserving the existing repository license. Exact installed versions are pinned in `package.json` and `package-lock.json`; use `npm ci`.

| Dependency | Why it is present |
| --- | --- |
| React / React DOM 19 | Component UI, local activity state, lazy scene loading, and error boundaries |
| TypeScript | Strict typed app/content/integration contracts and test type-checking |
| Vite / React plugin | Standard development server and static production build |
| Three.js | Maintained WebGL renderer, physical material/light primitives, geometry |
| React Three Fiber 9 | React integration with Three.js, scene lifecycle, demand rendering, pointer events |
| Drei 10 | Camera Controls transitions/orbit, rounded geometry, cursor behavior, paths, contact shadows |
| Lucide React | Consistent maintained icons rather than hand-drawn common UI icons |
| Oxlint | Linter supplied by the Vite template; no overlapping ESLint installation |
| Vitest / jsdom | Vite-compatible test runner and DOM environment, necessary to exercise interactions |
| Testing Library React / user-event / jest-dom | Accessible DOM queries, realistic keyboard/form interaction, readable assertions |
| `@types/*` | React, DOM, Three.js, and tooling TypeScript declarations |

Before installation, npm metadata showed React Three Fiber 9 supports React 19 and Three.js >=0.156; Drei 10 supports React 19, Fiber 9, and Three.js >=0.159. The installed Three.js 0.188 satisfies both ranges. Packages were checked against GitHub's advisory database before installation; npm's installation audit reported zero known vulnerabilities at that time. This is not a permanent guarantee—repeat dependency auditing during maintenance.

No physics, postprocessing, separate animation framework, global state store, routing library, UI component suite, analytics, provider SDK, or development scene tuner is installed. Guided camera transitions and local React state meet the current requirements without those overlapping systems. Camera Controls is provided through Drei's dependency and export, rather than a second direct installation.
