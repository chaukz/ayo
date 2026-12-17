# Roadmap

Statuses reflect code inspection, not assumed runtime validation. Acceptance for each completed item includes build/lint plus manual checks where browser, camera, or visual behavior is involved.

| Milestone | Objective / status | Dependencies and deliverables | Acceptance / remaining work |
|---|---|---|---|
| M1 | Initialize project — implemented | Vite, React, TS | Build and lint; verify setup |
| M2 | Three.js scene — implemented | R3F scene | Browser rendering check |
| M3 | Vehicle integration — implemented | GLB loading | Verify model and counts at runtime |
| M4 | State and camera — implemented | Zustand, camera controls | Verify focus/reset and mouse controls |
| M5 | Explosion foundation — implemented | Configured transforms | Verify smooth reversible transforms |
| M6 | Assembly interaction — implemented | IDs, metadata, inspector | Verify selection, isolation and assembly grouping |
| M7 | Webcam — implemented | Browser media | Permission/start/stop manual check |
| M8 | Worker tracking — implemented | MediaPipe assets | Worker lifecycle and webcam manual check |
| M9.1 | Gesture recognition — implemented | Landmark pipeline | Calibrate with varied hands/lighting |
| M9.2 | Interaction state machine — implemented | Recognition | Validate transitions manually |
| M9.2.5 | Locking and pinch hysteresis — implemented | State machine/config | Tune thresholds with camera |
| M9.3 | Virtual pointer — implemented | Pointer store | Validate mapping/smoothing manually |
| M9.4 | Gesture raycasting/selection — in progress in working tree | Pointer + assembly interaction; uncommitted `GestureRaycaster.tsx` and related edits | Review current changes, build/lint, wire/verify raycast selection end to end |
| M9.5 | Gesture orbit — pending | M9.4 | Gesture controls orbit while mouse remains usable |
| M9.6 | Gesture pan — pending | M9.5 | Peace gesture pans predictably |
| M9.7 | Gesture explode/assemble — pending | M9.4 | Two palms drive deterministic amount |
| M9.8 | Gesture zoom — pending | M9.5 | Two pinches zoom without jitter |
| M9.9 | Calibration/refinement — pending | Gesture actions | Configurable thresholds tested across conditions |
| M10 | Performance — planned | Integrated features | Profile consumer/integrated GPU hardware and optimize evidence-based bottlenecks |
| M11 | UI polish — planned | Core interactions | Usability and responsive interface review |
| M12 | Optional mechanical animation — deferred | Stable core | Define focused animation scope before implementation |

Current milestone: M9.4. No browser or webcam validation is asserted by this roadmap.
