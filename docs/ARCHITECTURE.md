# Architecture

AYO is a Vite, React 19 and strict TypeScript application. `src/main.tsx` mounts `App`; `App.tsx` composes scene, UI and webcam/gesture overlays. React Three Fiber hosts the Three.js scene; Drei supplies model/camera utilities. `Scene.tsx` composes `Car.tsx`, camera controls and scene controls. Car loads the GLB and registers logical assemblies; definitions and metadata live in `src/data/` and IDs/grouping in `src/utils/`.

```mermaid
graph LR
 Webcam --> useWebcam --> useHandTracking --> Worker
  Worker --> MediaPipe --> recognizeHands --> GestureStateMachine
  GestureStateMachine --> useVirtualPointer --> PointerStore
  PointerStore --> GestureRaycaster --> SceneStore
  useHandTracking --> SceneStore
  SceneStore --> GestureSceneController --> OrbitControls
  SceneStore --> Car
```

`useWebcam` owns browser media lifecycle. `useHandTracking` transfers frames to `src/workers/handTracking.worker.ts`, where MediaPipe Tasks Vision inference, gesture classification and state machine updates run. Typed messages are defined in `src/types/handTracking.ts`. `useHandOverlay` draws landmarks separately. Gesture geometry, classification, interaction resolution, thresholds and pointer mapping are split under `src/utils/gestures/`.

`GestureStateMachine` applies activation/release delays, locks a mode while active, and resets after tracking timeout. Pinch hysteresis is part of recognition. `useVirtualPointer` maps index landmarks, applies timestamp-based smoothing and updates `usePointerStore`; `VirtualPointer` renders the cursor. `GestureRaycaster` maps the pointer to a Three.js ray, updates gesture-owned hover state, and selects the hovered logical assembly on pinch. `useHandTracking` publishes the latest interaction to `useSceneStore`; `GestureSceneController` maps orbit, pan, explosion and zoom modes to the scene and default OrbitControls.

Mouse and gesture hover are stored separately. `useComponentInteraction` displays mouse hover first and falls back to gesture hover, preventing gesture raycasts from overwriting the physical mouse's highlight. Mouse selection remains available through `InteractiveModel` and mouse camera control remains available through OrbitControls.

`useSceneStore` holds explosion amount, selection/hover/isolation, component registry, camera requests and the latest gesture interaction. The explosion hook applies configured target offsets to logical parts deterministically; no physics simulation. Component selection/highlighting operates on assembly IDs. The user manually verified pointing/selection, zoom, explosion, and mouse coexistence. Gesture orbit, pan and reverse reassembly still need explicit manual checks; calibration remains pending. Confirm model mesh/assembly counts against the loaded model at runtime; README's 159/38 figures are not independently verified here.

Performance boundaries: inference is moved off the rendering thread; high-frequency pointer state is separated from scene state; Three.js objects/material references are cached where implemented. Browser/WebGL and webcam behavior needs manual validation.
