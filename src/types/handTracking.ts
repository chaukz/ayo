import type { GestureInteraction } from "./gestureInteraction";
import type {
    HandLandmarkerResult,
} from "@mediapipe/tasks-vision";

import type {
    RecognizedHand,
} from "./gestures";

export type HandTrackingWorkerRequest =
    | {
    type: "INIT";
}
    | {
    type: "DETECT";
    frame: ImageBitmap;
    timestamp: number;
}
    | {
    type: "DISPOSE";
};

export type HandTrackingWorkerResponse =
    | {
    type: "READY";
}
    | {
    type: "RESULT";
    result: HandLandmarkerResult;
    gestures: RecognizedHand[];
    interaction: GestureInteraction;
    inferenceTime: number;
    timestamp: number;
}
    | {
    type: "ERROR";
    error: string;
}
    | {
    type: "DISPOSED";
};
