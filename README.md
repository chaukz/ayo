# AYO

**An interactive, gesture-controlled 3D vehicle exploration and diagnostic platform.**

AYO combines real-time 3D rendering, computer vision and hand gesture recognition to allow users to explore, manipulate and inspect complex mechanical assemblies without relying exclusively on traditional input devices.

The project currently uses a Nissan Silvia S15 Spec-R Aero as its primary vehicle model.

## Project Vision

AYO aims to provide an intuitive alternative to traditional 3D model interaction by combining mechanical visualization with touchless controls.

Potential applications include:

- Automotive education and training.
- Mechanical component inspection.
- Interactive technical demonstrations.
- Engineering visualization.
- Gesture-based human-computer interaction.
- Virtual vehicle diagnostics.

AYO is currently an experimental visualization platform rather than a production-ready vehicle diagnostic system.

## Features

### 3D Vehicle Exploration

- Interactive 3D vehicle rendering.
- Camera rotation, panning and zooming.
- Controlled exploded views.
- Smooth assembly and reassembly transitions.
- Individual component highlighting and selection.
- Component isolation.
- Automatic camera focusing.
- Component information inspector.

### Computer Vision

- Real-time webcam integration.
- MediaPipe hand landmark detection.
- Support for tracking two hands simultaneously.
- Hand landmark visualization.
- Handedness and confidence diagnostics.
- Background inference using Web Workers.
- Gesture recognition and classification.

### Gesture Interaction

- Gesture activation and release delays.
- Gesture locking.
- Pinch hysteresis.
- Tracking timeout handling.
- Virtual pointer with frame-independent smoothing.
- Pointer freezing during selection.
- Gesture-based component raycasting and component selection are implemented.

## Gesture Controls

| Gesture | Intended Action |
|---|---|
| Single index finger | Move virtual pointer |
| Single pinch | Select component |
| Closed fist | Rotate camera |
| Peace sign | Pan camera |
| Two open palms | Explode or reassemble vehicle |
| Two pinches | Zoom camera |

Gesture recognition is implemented for all six gestures. Pointing, component selection, orbit, pan, explosion and zoom are connected; reverse reassembly still needs explicit manual validation.

Traditional mouse controls remain supported.

## Technology Stack

| Technology | Purpose |
|---|---|
| React | Application interface |
| TypeScript | Type-safe application development |
| Three.js | 3D rendering and spatial calculations |
| React Three Fiber | React integration with Three.js |
| React Three Drei | 3D utilities and camera controls |
| Zustand | Global application state |
| MediaPipe Tasks Vision | Hand tracking |
| Web Workers | Background computer vision processing |
| Vite | Development and build tooling |
| CSS | Interface styling |
| GLTF / GLB | 3D model assets |

## Application Architecture

AYO separates rendering, computer vision, gesture recognition and interaction state into independent systems.

### Computer Vision Pipeline

```text
Webcam
  |
  v
Frame Capture
  |
  v
Hand Tracking Web Worker
  |
  v
MediaPipe Hand Landmarker
  |
  v
Gesture Recognition Engine
  |
  v
Gesture State Machine
  |
  v
Interaction Controllers
  |
  v
Zustand / Three.js Scene
```

Computer vision inference runs inside a dedicated Web Worker to minimize interference with the main rendering thread.

### Virtual Pointer Pipeline

```text
Index Fingertip Landmarks
  |
  v
Normalized Pointer Coordinates
  |
  v
Pointer Mapping
  |
  v
Frame-Independent Smoothing
  |
  v
Zustand Pointer Store
  |
  +--> Virtual Cursor
  |
  +--> Three.js Raycasting
         |
         v
       Component Interaction
```

### Component Architecture

The vehicle model consists of 159 renderable meshes organized into 38 logical assemblies.

| Assembly Category | Count |
|---|---:|
| Body and mechanical assemblies | 26 |
| Wheels | 4 |
| Brake discs | 4 |
| Brake calipers | 4 |
| Total | 38 |

Logical component IDs allow multiple meshes to behave as a single selectable mechanical assembly.

Component selection, highlighting, isolation, camera focusing and exploded views operate using these logical assemblies rather than individual mesh UUIDs.

## Project Structure

```text
ayo/
├── public/
│   ├── models/
│   └── mediapipe/
├── src/
│   ├── components/
│   │   ├── gestures/
│   │   ├── scene/
│   │   ├── ui/
│   │   └── webcam/
│   ├── data/
│   │   ├── componentDefinitions.ts
│   │   ├── componentMetadata.ts
│   │   └── explosionConfig.ts
│   ├── hooks/
│   ├── store/
│   │   ├── useSceneStore.ts
│   │   └── usePointerStore.ts
│   ├── types/
│   ├── utils/
│   │   ├── gestures/
│   │   └── handTracking/
│   ├── workers/
│   │   └── handTracking.worker.ts
│   ├── App.tsx
│   └── App.css
├── package.json
├── README.md
└── AGENTS.md (planned)
```

The repository source is the authoritative reference for the current file structure and implementation.

## Core Systems

### Explosion Engine

The explosion engine uses predefined directions and distances for each logical assembly.

Components interpolate smoothly between their assembled and exploded positions.

The system is intentionally deterministic rather than physics-based. Components remain suspended at controlled positions until the explosion amount changes.

### Gesture Recognition Engine

Hand gestures are classified using:

- Finger joint angles.
- Finger extension ratios.
- Normalized pinch distances.
- Hand landmarks.
- Handedness information.
- Previous recognition states.

Recognition thresholds are configurable and may require further calibration.

### Gesture State Machine

The interaction state machine manages the following modes:

```text
IDLE
POINTING
SELECTING
ORBITING
PANNING
EXPLODING
ZOOMING
```

Activation delays, release delays and gesture locking reduce unintended interaction transitions.

Movement is suspended during uncertain gesture recognition to prevent unintended scene manipulation.

### State Management

Zustand manages application state through separate stores.

**Scene Store**

- Explosion amount.
- Selected component.
- Hovered component.
- Component isolation.
- Component registry.
- Camera actions.

**Pointer Store**

- Normalized pointer position.
- Pointer visibility.
- Pinch state.

High-frequency interaction updates should avoid unnecessary React component renders.

## Getting Started

### Prerequisites

- Node.js compatible with the project's dependencies.
- npm.
- Git.
- WebGL-compatible browser.
- Webcam for gesture interaction.

### Installation

```bash
git clone https://github.com/chaukz/ayo.git
cd ayo
npm install
```

### Start Development Server

```bash
npm run dev
```

Open the local URL provided by Vite.

### Production Build

```bash
npm run build
```

### Linting

```bash
npm run lint
```

### Preview Production Build

```bash
npm run preview
```

### Webcam Permissions

Gesture controls require browser permission to access the webcam.

Camera access generally requires localhost or a secure HTTPS context.

The required GLB model, MediaPipe task model and WASM assets must be available under the appropriate public asset paths.

## Development Roadmap

### Phase 1 — 3D Foundation

- [x] M1 — Project initialization
- [x] M2 — Three.js scene foundation
- [x] M3 — Vehicle model integration
- [x] M4 — Scene state and camera controls
- [x] M5 — Exploded view foundation
- [x] M6 — Component interaction and controlled assemblies

### Phase 2 — Computer Vision

- [x] M7 — Webcam integration
- [x] M8 — Hand tracking and Web Worker integration

### Phase 3 — Gesture Interaction

- [x] M9.1 — Gesture recognition engine
- [x] M9.2 — Interaction state machine
- [x] M9.2.5 — Gesture locking and pinch hysteresis
- [x] M9.3 — Virtual pointer implementation
- [x] M9.4 — Gesture raycasting and component selection (manually verified)
- [x] M9.5 — Gesture-controlled camera orbit (manually verified)
- [x] M9.6 — Gesture-controlled camera panning (manually verified)
- [ ] M9.7 — Gesture-controlled explosion and reassembly
- [x] M9.8 — Gesture-controlled camera zoom (manually verified)
- [ ] M9.9 — Gesture calibration and refinement

### Phase 4 — Optimization and Polish

- [ ] M10 — Performance optimization
- [ ] M11 — Interface refinement and application polish
- [ ] M12 — Optional mechanical component animations

## Current Development Status

The project is currently progressing through M9: Gesture Interaction, with reverse reassembly and calibration still to validate.

Gesture pointing and component selection, orbit, pan, zoom, explosion, mouse hover/selection coexistence, and mouse camera controls have been manually verified. The production build passes; lint has no errors and one warning in `src/hooks/useWebcam.ts`. Reverse reassembly still needs an explicit manual check. Gesture calibration across varied conditions remains M9.9 work.

Existing mouse interaction, component highlighting, isolation, camera focusing and exploded views must remain functional throughout development.

Milestones should only be considered fully validated after appropriate build checks and runtime testing.

## Engineering Principles

- Prefer modular, maintainable architecture.
- Reuse existing systems before introducing new abstractions.
- Maintain strict TypeScript compatibility.
- Separate rendering from computer vision processing.
- Avoid unnecessary dependencies.
- Avoid unnecessary React renders.
- Reuse Three.js objects where practical.
- Keep gesture thresholds configurable.
- Preserve traditional mouse controls.
- Maintain deterministic component transformations.
- Prioritize measurable performance improvements.
- Implement and validate features incrementally.

## Performance

AYO is designed to operate on consumer hardware, including laptops with integrated graphics.

Performance considerations include:

- Background hand tracking inference.
- Controlled inference frequency.
- Frame-independent interpolation.
- Cached mesh references.
- Reusable Three.js objects.
- Minimal high-frequency React state updates.

Formal performance benchmarking and optimization are planned for M10.

## Development Workflow

Development follows a milestone-based engineering process:

1. Inspect the existing implementation.
2. Define feature requirements.
3. Establish acceptance criteria.
4. Plan the implementation.
5. Implement the smallest coherent change.
6. Run build and lint checks.
7. Perform manual runtime validation.
8. Review changes using Git.
9. Update documentation.
10. Commit approved changes.

AI-assisted development should follow the existing architecture rather than replacing working systems without justification.

## Future Possibilities

- Interactive mechanical animations.
- Additional vehicle models.
- Engine assembly exploration.
- Component annotations.
- Educational guided demonstrations.
- Improved gesture calibration.
- Alternative interaction modes.
- Expanded mechanical visualization capabilities.

## Author

**chaukz**

GitHub: https://github.com/chaukz

## License and Asset Attribution

A project license has not been specified in this document.

Third-party vehicle models, textures and other assets remain subject to their respective licenses. Asset attribution and redistribution permissions should be verified before public distribution.``
