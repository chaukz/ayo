import type { InteractionMode } from "../../types/gestureInteraction";

export const GESTURE_CONFIG = {
  activationDelay: {
    IDLE: 0,
    POINTING: 100,
    SELECTING: 100,
    ORBITING: 200,
    PANNING: 200,
    EXPLODING: 250,
    ZOOMING: 250,
  } satisfies Record<InteractionMode, number>,

  releaseDelay: 200,

  trackingTimeout: 500,

  pinch: {
    enterThreshold: 0.35,
    exitThreshold: 0.50,
  },
} as const;
