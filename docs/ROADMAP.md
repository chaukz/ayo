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
| M9.4 | Gesture raycasting/selection — implemented and manually verified | Pointer + assembly interaction; `GestureRaycaster.tsx` | Build/lint passed; user verified pointing, component selection, and mouse hover/selection coexistence |
| M9.5 | Gesture orbit — implemented; manual validation pending | M9.4 | Verify fist gesture orbits predictably while mouse remains usable |
| M9.6 | Gesture pan — implemented; manual validation pending | M9.5 | Verify peace gesture pans predictably |
| M9.7 | Gesture explode/assemble — implemented; partial manual validation | M9.4 | Explosion was verified; explicitly verify reverse reassembly |
| M9.8 | Gesture zoom — implemented and manually verified | M9.5 | User verified two-hand zoom without a visible jump, including after tracking interruption |
| M9.9 | Calibration/refinement — pending | Gesture actions | Configurable thresholds tested across conditions |
| M10 | Performance — planned | Integrated features | Profile consumer/integrated GPU hardware and optimize evidence-based bottlenecks |
| M11 | UI polish — planned | Core interactions | Usability and responsive interface review |
| M12 | Optional mechanical animation — deferred | Stable core | Define focused animation scope before implementation |

Current milestone: M9 gesture validation/refinement. Pointing/selection, zoom, explosion, and mouse coexistence were manually verified by the user. Orbit, pan and reverse reassembly still need explicit manual checks; M9.9 calibration remains pending.
