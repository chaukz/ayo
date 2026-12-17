# Development handover

## Current state

Current milestone: **M9.4, gesture raycasting and component selection**. Last established completed milestone: M9.3 virtual pointer. The working tree contains user changes that appear to advance M9.4; they are not committed and have not been validated in this session.

## Implemented

React/TypeScript + Vite application; R3F vehicle scene and GLB assets; camera and mouse controls; assembly-based selection/inspection and deterministic explosion; webcam capture; MediaPipe two-hand inference in a worker; gesture classification, state machine, delays/locking/hysteresis; virtual pointer mapping and smoothing.

## Validation

Build/lint status: not yet run in this session. No automated test script is configured. Browser rendering, webcam permissions, tracking, gesture calibration, raycasting and selection require manual checks; none are claimed as passed. The 159 mesh / 38 assembly README counts remain unverified against an automated asset inspection.

## Pending / risks

M9.4 changes in the working tree require review and validation. M9.5–M9.9 gesture scene actions remain roadmap work pending inspection. M10 performance measurement and M11 polish are planned; M12 optional. Known limitations include no documented automated tests, calibration/runtime evidence, or asset attribution audit.

## Configuration and blockers

Gesture settings: `src/utils/gestures/gestureConfig.ts`; pointer settings: `src/utils/gestures/pointerConfig.ts`; explosion offsets: `src/data/explosionConfig.ts`. No other blocker identified from static inspection.

## Recommended next sequence

1. Preserve and review the existing M9.4 working-tree edits.
2. Run production build and lint, then fix only task-related failures with approval as applicable.
3. Manually verify webcam tracking, pointer-to-ray mapping, selection, and mouse coexistence.
4. Update this handover with evidence, then define M9.5 acceptance.

Important files: `src/components/scene/GestureRaycaster.tsx`, `src/components/scene/Car.tsx`, `src/hooks/useVirtualPointer.ts`, `src/hooks/useComponentInteraction.ts`, `src/store/usePointerStore.ts`, `src/store/useSceneStore.ts`, `src/workers/handTracking.worker.ts`.

## Session history

- 2026-12-17: Documentation initialized from source inspection. Existing user code changes preserved. Build/lint not yet run.
