
import type {
    HandLandmarkerResult,
} from "@mediapipe/tasks-vision";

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
