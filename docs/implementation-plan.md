# Milestones and launch boundary

## Initial constraints

The repository contained only an Apache-2.0 license and minimal README. There was no application to rewrite, no package/lockfile to reuse, no existing tests, and no supplied assets or business integrations. GitHub Actions inspection found only the agent workflow and no failed jobs.

## Implementation slices

1. **Foundation:** scaffold React/TypeScript/Vite, tokens, desktop/mobile shell, one navigation state, optional procedural campus, simplified map, and complete welcome orientation.
2. **Seven-stop journey:** screening-room fallback/configurable native video, four-agent local demo, quiz, fictional arcade, example services, and truthful partner/booking states.
3. **Interaction and resilience:** targeted DOM/adapter tests, keyboard focus, reduced motion, browser fragments, scene failures/context loss, input validation, native media retries, responsive menu.
4. **Handoff:** environment examples, integration boundaries, dependency rationale, asset register, strict type-check/build/lint/test verification, and security review.

These produce a working concept experience, not a production-connected company launch.

## Verification scope

- Automated tests exercise navigation, keyboard actions, motion preference propagation, context-loss fallback, quiz/arcade scoring and restart, demo success/errors/abort, media fallback/loading/error/retry, content rendering, and booking URL validation.
- Navigation tests replace the WebGL scene with a test double; they do not prove GPU rendering or smoothness.
- Browser verification covers the actual procedural scene and responsive HTML. Headless software WebGL is not a substitute for real mobile/tablet GPU or assistive-technology testing.
- Build output retains a lazy-loaded 3D large-chunk warning. Dependencies may emit a Three.js Clock deprecation warning; verify/update upstream integration before future Three.js upgrades.
- Production media/caption playback and external booking cannot be end-to-end verified until approved real destinations/files are supplied. Tests cover their configured markup and event states.
- No backend, AI credentials, appointment creation, partner approval, production assets, or formal accessibility certification is claimed.

## Next milestone

Obtain approved brand assets, company copy, services, partner authorizations, film/captions/transcript, and a booking destination. Then run content/legal review, real-media playback/CORS checks, keyboard/screen-reader review, and performance profiling on representative devices. Only add a live AI backend when its authentication, privacy, validation, rate limiting, evaluation, and operational ownership are agreed.
