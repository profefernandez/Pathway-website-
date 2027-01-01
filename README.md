# 60 Watts of Clarity

A guided, seven-stop AI campus built with React, TypeScript, Vite, and React Three Fiber. The 3D campus is an optional enhancement: all activities and information remain available through semantic HTML and the simplified campus map.

## Run locally

Use Node.js **22.22.2+**, **24.15+**, or **26+** on those supported release lines (Node 24.22.1 was used during development). The test environment has a newer minimum than Vite itself.

```sh
npm ci
npm run dev
```

```sh
npm run typecheck
npm run lint
npm test
npm run build
npm run preview
```

Deploy `dist/` to a static HTTPS host. Navigation uses URL fragments (`#welcome`, `#cinema`, `#lab`, `#quiz`, `#arcade`, `#services`, `#booking`), so no server-side route rewrites are needed. For subdirectory hosting, configure Vite's `base` before building.

## What works

- Guided next/previous navigation, direct-stop menu, visited progress, browser history, keyboard focus, touch/mouse orbit, and reduced-motion camera transitions.
- Optional lazy-loaded 3D campus, simplified interactive map, scene error fallback, and context-loss recovery to simplified mode.
- Native video player with loading/error/retry states, optional poster and English WebVTT captions. Without a source, an intentionally labeled screening-room placeholder appears.
- Four **local-only demo agents** with predetermined responses, input limits, cancellation, loading, and simulated error/retry states. No AI provider is integrated.
- Four-question AI literacy quiz and three-round fictional-model arcade with explanations, scores, review, and restart. Educational, not certification or real-model identification.
- Expandable example services, reserved partner spaces, and configurable external booking.

Activity state is session-local and resets when leaving its stop or refreshing; visited progress resets on refresh. There are no accounts, analytics, cookies, prompt persistence, or automatic API calls. Loading configured remote media or following a booking link contacts that host.

## Configure content and integrations

Copy `.env.example` to `.env.local`, configure public URLs, then restart Vite (rebuild for production). Local media belongs under `public/media/`; create this directory only when adding approved files.

| Variable | Purpose | Default |
| --- | --- | --- |
| `VITE_VIDEO_URL` | HTTPS or root-relative browser-playable video | No video; labeled placeholder |
| `VITE_CAPTIONS_URL` | HTTPS or root-relative English `.vtt` captions | No captions; visible warning if video is set |
| `VITE_VIDEO_POSTER_URL` | HTTPS or root-relative poster image | Native empty/loading player |
| `VITE_BOOKING_URL` | HTTPS booking page | Disabled, explicitly unconfigured action |

These are **public client-side settings, never secrets**. Unsupported/unsafe URL schemes are treated as unconfigured. When captions are configured, media uses anonymous CORS: remote hosts must permit the site origin. Without captions, video playback does not require CORS permission. Supply approved captions and a transcript before publishing a company video. Browsers must support the configured video format; adaptive streaming is not implemented.

Edit copy, questions, fictional scenarios, services, and partners in `src/content/`. The company name is supplied; the visual identity, all service descriptions, and partner slots are **provisional**. No partnerships, customer results, testimonials, or certifications are claimed.

For a real AI service, implement `AgentAdapter` in `src/features/ai-lab/agent-adapter.ts` and explicitly inject it into `AiLab`. Build an authenticated/rate-limited server endpoint with validation, timeouts, appropriate privacy controls, and provider credentials held **only on that server**. Do not put credentials in any `VITE_*` setting. The current demo sends nothing and deliberately ignores prompt semantics.

## Project notes

- [Architecture and design tokens](docs/architecture.md)
- [Dependency rationale](docs/dependencies.md)
- [Asset register and replacements](docs/asset-register.md)
- [Milestones, verification, and remaining production work](docs/implementation-plan.md)

This is a working interactive **concept prototype**, not photorealistic commissioned artwork or a production-connected business site. Approved branding/content, media, booking configuration, real-device performance checks, and accessibility review are required before launch.
