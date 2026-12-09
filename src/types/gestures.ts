
export type GestureType =
    | "NONE"
    | "POINT"
    | "PINCH"
    | "FIST"
    | "TWO_FINGERS"
    | "OPEN_PALM";

export type Handedness =
    | "Left"
    | "Right"
    | "Unknown";

export interface Point2D {
    x: number;
    y: number;
}

export interface Point3D extends Point2D {
    z: number;
}

export interface FingerState {
    thumb: boolean;
    index: boolean;
    middle: boolean;
    ring: boolean;
    pinky: boolean;
}

export interface RecognizedHand {
    handedness: Handedness;
    gesture: GestureType;
    fingers: FingerState;
    pointer: Point2D;
    palmCenter: Point3D;
    pinchDistance: number;
    isPinching: boolean;
}
