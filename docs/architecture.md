# Architecture

## Progressive enhancement

`src/app/App.tsx` owns the current stop, visited set, mobile menu, and view mode. The URL fragment is the navigation entry/history boundary. Both navigation and the camera receive this single selected stop; the scene never owns a competing route. Links to stop details deliberately focus/scroll without changing the route fragment.

The app renders essential HTML immediately. `ExperienceHost` lazily imports the 3D scene in a Suspense boundary. The journey menu and features remain usable while loading. An error boundary shows an interactive map if the chunk or scene fails; context loss switches to the simplified map. Visitors can explicitly toggle 3D off without losing stop content.

`Experience.tsx` uses Three.js materials and lights, React Three Fiber rendering, and Drei's geometry, camera controls, contact shadows, and line primitives. A shared pavilion/block/tree composition makes a compact procedural campus. Camera Controls owns transitions and orbit behavior; no custom engine, physics, frame-loop animation, or postprocessing is implemented. Mouse wheel zoom is disabled to avoid capturing page scrolling. Primary navigation never requires moving through a 3D world.

Pavilions support pointer selection and hover highlights. Equivalent named links are always in the DOM menu, so no information/action depends on 3D hit-testing. Canvas labels using separate React roots are intentionally avoided. Native HTML is used for controls, forms, details disclosures, video, and progress; an additional UI framework would not materially simplify this interface.

## Boundaries

| Location | Responsibility |
| --- | --- |
| `src/content/` | Journey destinations, editable example services/partners, quiz and fictional arcade data |
| `src/components/Navigation.tsx` | Accessible route menu and visited progress |
| `src/experience/` | Canvas, environment, library-managed camera, loading/error/simplified visuals |
| `src/features/` | Feature-local interactions and presentation |
| `src/features/challenges/` | Shared answer/score/restart mechanics for two closely related educational activities |
| `src/features/ai-lab/agent-adapter.ts` | Typed integration boundary and cancellable, deterministic local demo |
| `src/lib/config.ts` | Public URL configuration and allowed-protocol validation |
| `src/lib/useMotionPreference.ts` | Reactive OS motion preference |
| `tests/` | DOM interactions and adapter/config boundary tests; WebGL scene mocked for navigation tests |

The demo has no network client and never persists prompts. Input is limited to 600 characters and validated again at the adapter boundary. React renders responses as text, not HTML. No booking form or personal-data collection exists. HTTPS booking links open with `noopener noreferrer`. Live adapters are not included; their backend must independently enforce authorization, validation, size/rate limits, safe errors, cancellation/timeouts, and privacy requirements.

Quiz/arcade scores are derived from recorded answer indices rather than independent score counters. Each question accepts one answer and displays an explanation before progression. Game state resets on navigation away; revisiting a stop begins a new activity. This is intentional and disclosed in the README.

## Design system

`src/styles/tokens.css` is the documented token source:

- `--color-*`: terracotta brand, warm neutral surfaces, sage text, borders, success/error colors.
- `--font-*`, `--text-*`, `--leading-*`, `--weight-*`: system sans/serif stacks and type hierarchy; no remote font requests.
- `--space-*`, `--radius-*`, `--shadow-*`: shared spacing, corners, and restrained elevation.
- `--duration-*`, `--ease-*`: motion primitives.
- `--layer-*`, `--focus-ring`: scene/content/menu/skip-link layers and visible focus.

Global CSS contains reset/base rules and reusable utilities only; shell/scene rules are under campus classes, feature rules under feature classes. Scene material colors are presentation constants, separate from business content. The mobile menu remains reachable in a sticky header and closes after choosing a destination. OS reduced-motion changes disable camera transitions and CSS animation.

## Performance and constraints

The scene renders on demand; DPR is capped at 1.5, shadows at 1024, and contact shadows render once. There are no remote models/textures/HDRIs, continuous ambient animation, or postprocessing passes. A simplified mode avoids the 3D import/render path when selected before it loads and unmounts the canvas afterward.

The Three.js/R3F/Drei chunk remains substantial (approximately 266 KB gzip in the initial build) and generates Vite's large-chunk advisory. It is intentionally lazy rather than hidden by increasing the warning threshold. Test representative mobile GPUs before launch; simplified mode is the current low-cost option, not an automatic performance detector. There is no no-JavaScript version.
