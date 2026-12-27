# Development handover

## Current state

Current focus: **M9.5–M9.9 gesture validation and calibration**. M9.4 gesture raycasting/selection and M9.8 zoom have passed the user's manual checks. M9.7 explosion was manually checked; reverse reassembly, M9.5 orbit, M9.6 pan, and M9.9 calibration still need explicit checks.

## Implemented

React/TypeScript + Vite application; R3F vehicle scene and GLB assets; camera and mouse controls; assembly-based selection/inspection and deterministic explosion; webcam capture; MediaPipe two-hand inference in a worker; gesture classification, state machine, delays/locking/hysteresis; virtual pointer mapping and smoothing; gesture raycasting/selection; gesture scene controller for orbit, pan, explosion and zoom.

## Validation

User ran `npm run build` successfully, including `tsc -b`; Vite reports the main bundle is over 500 kB. `npm run lint` reports 0 errors and 1 warning in untouched `src/hooks/useWebcam.ts:80`. The user manually verified gesture pointing and component selection, zoom, explosion, mouse hover/selection coexistence, and mouse camera controls. Orbit, pan, reverse reassembly, and calibration across varied conditions remain unverified. No automated test script is configured. The 159 mesh / 38 assembly README counts remain unverified against an automated asset inspection.

## Pending / risks

M9.5 orbit, M9.6 pan and reverse M9.7 reassembly need explicit manual checks; M9.9 calibration needs testing across varied hands/lighting. M10 performance measurement and M11 polish are planned; M12 optional. Known limitations include no automated tests, incomplete gesture calibration evidence, unverified model counts, and no asset attribution audit.

## Configuration and blockers

Gesture settings: `src/utils/gestures/gestureConfig.ts`; pointer settings: `src/utils/gestures/pointerConfig.ts`; explosion offsets: `src/data/explosionConfig.ts`. No other blocker identified from static inspection.

## Recommended next sequence

1. Manually verify fist orbit and peace-sign pan while preserving mouse controls.
2. Verify that increasing and decreasing the two-palm spread both explode and reassemble the vehicle.
3. Begin M9.9 calibration checks across hand positions, lighting, and tracking interruptions.
4. Keep build/lint evidence and manual results updated here; no browser behavior should be claimed without a user check.

Important files: `src/components/scene/GestureRaycaster.tsx`, `src/components/scene/Car.tsx`, `src/hooks/useVirtualPointer.ts`, `src/hooks/useComponentInteraction.ts`, `src/store/usePointerStore.ts`, `src/store/useSceneStore.ts`, `src/workers/handTracking.worker.ts`.

## Session history

- 2026-12-17: Documentation initialized from source inspection. Existing user code changes preserved.
- 2026-12-28: User manually verified gesture pointing/selection, zoom, explosion, mouse hover/selection coexistence, and mouse camera controls. User-reported build passed; lint had no errors and one existing `useWebcam.ts` warning. Orbit, pan, reverse reassembly, and calibration remain to be checked.
- 2026-12-28: Replaced unsupported OrbitControls `rotateLeft`/`rotateUp`/`pan` calls with public angle setters and camera/target translation. Build and lint pass; orbit and pan still require browser validation.
