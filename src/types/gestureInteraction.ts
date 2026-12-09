
import type {
    RecognizedHand,
} from "./gestures";

export type InteractionMode =
    | "IDLE"
    | "POINTING"
    | "SELECTING"
    | "ORBITING"
    | "PANNING"
    | "EXPLODING"
    | "ZOOMING";

export interface GestureInteraction {
    mode: InteractionMode;
    hands: RecognizedHand[];
    timestamp: number;
}

export interface GestureMachineState {
    mode: InteractionMode;
    candidateMode: InteractionMode;
    candidateSince: number;
    activatedAt: number;
}

