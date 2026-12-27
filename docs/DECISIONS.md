# Decisions

Historical rationale was not present in the inspected Git history, so rationale below is inferred from implementation and supplied project context, not attributed as historical fact.

| ID | Status | Context and decision | Rationale | Trade-offs / consequences |
|---|---|---|---|---|
| ADR-001 | Active | React + TypeScript UI | Component composition and static checks | React updates need care for high frequency state |
| ADR-002 | Active | Three.js via React Three Fiber and Drei | Declarative scene with Three.js capabilities | Rendering lifecycle follows React integration |
| ADR-003 | Active | Zustand separates scene and pointer state | Shared state without prop threading | Store subscriptions can trigger renders |
| ADR-004 | Active | GLB vehicle assets | Runtime model delivery | Asset licensing and naming matter |
| ADR-005 | Active | Select logical assemblies, not individual meshes | Mechanical parts may comprise several meshes | Definitions and IDs must match asset structure |
| ADR-006 | Active | Deterministic configured explosion transforms | Repeatable inspection and reassembly | Requires authored offsets; no physical simulation |
| ADR-007 | Active | MediaPipe Tasks Vision for hands | Existing landmark pipeline | Requires model/WASM assets and browser support |
| ADR-008 | Active | Inference in dedicated Web Worker | Reduce main-thread inference load | Frame transfer and worker lifecycle complexity |
| ADR-009 | Active | Gesture state machine with activation/release delay and locking | Stabilize transient recognition | Adds interaction latency |
| ADR-010 | Active | Pinch hysteresis | Reduce threshold chatter | Requires calibration |
| ADR-011 | Active | Timestamp-based pointer smoothing | Frame-rate-independent behavior | Smoothing trades responsiveness for stability |
| ADR-012 | Active | Keep mouse interaction | Existing accessible fallback/control path | Gesture integration must coexist with pointer events |
| ADR-013 | Active | Track mouse and gesture hover separately; mouse hover takes priority | Prevent gesture raycasts from overwriting physical mouse feedback while retaining a single highlighted component | Gesture hover is shown only when the mouse is not hovering a component |
