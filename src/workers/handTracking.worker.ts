/// <reference lib="webworker" />
import { recognizeHands } from "../utils/gestures/recognizeHands";
import type {
    HandLandmarker,
} from "@mediapipe/tasks-vision";

import { createHandLandmarker } from "../utils/handTracking/createHandLandmarker";
import { GestureStateMachine } from "../utils/gestures/GestureStateMachine";
import type {
    HandTrackingWorkerRequest,
    HandTrackingWorkerResponse,
} from "../types/handTracking";
import type { RecognizedHand } from "../types/gestures";
import { GESTURE_CONFIG } from "../utils/gestures/gestureConfig";

const worker = self as unknown as DedicatedWorkerGlobalScope;
const gestureMachine = new GestureStateMachine();
let previousHands: RecognizedHand[] = [];
let lastTrackingTimestamp: number | null = null;

let landmarker: HandLandmarker | null = null;
let initializing = false;
let disposed = false;

function send(message: HandTrackingWorkerResponse) {
    worker.postMessage(message);
}

function reportError(error: unknown) {
    send({
        type: "ERROR",
        error:
            error instanceof Error
                ? error.message
                : String(error),
    });
}

async function initialize() {
    if (initializing || disposed) return;

    if (landmarker) {
        send({ type: "READY" });
        return;
    }

    initializing = true;

    try {
        const instance = await createHandLandmarker();

        if (disposed) {
            instance.close();
            return;
        }

        landmarker = instance;

        send({ type: "READY" });
    } catch (error) {
        reportError(error);
    } finally {
        initializing = false;
    }
}



function detect(
    frame: ImageBitmap,
    timestamp: number
) {
    try {
        if (!landmarker || disposed) {
            throw new Error(
                "Hand landmarker is not initialized."
            );
        }

        const startTime = performance.now();

        const result = landmarker.detectForVideo(
            frame,
            timestamp
        );

        const inferenceTime =
            performance.now() - startTime;

        if (
            lastTrackingTimestamp !== null &&
            timestamp - lastTrackingTimestamp >
                GESTURE_CONFIG.trackingTimeout
        ) {
            previousHands = [];
            gestureMachine.reset();
        }

        lastTrackingTimestamp = timestamp;

        const gestures = recognizeHands(
            result,
            previousHands
        );

        previousHands = gestures;

        const interaction = gestureMachine.update(
            gestures,
            timestamp
        );

        send({
            type: "RESULT",
            result,
            gestures,
            interaction,
            inferenceTime,
            timestamp,
        });
    } catch (error) {
        gestureMachine.reset();
        reportError(error);
        previousHands = [];
        lastTrackingTimestamp = null;
    } finally {
        frame.close();
    }
}



function dispose() {
    disposed = true;

    gestureMachine.reset();
    previousHands = [];
    lastTrackingTimestamp = null;

    landmarker?.close();
    landmarker = null;

    send({ type: "DISPOSED" });

    worker.close();
}

worker.onmessage = (
    event: MessageEvent<HandTrackingWorkerRequest>
) => {
    const message = event.data;

    switch (message.type) {
        case "INIT":
            void initialize();
            break;

        case "DETECT":
            detect(
                message.frame,
                message.timestamp
            );
            break;

        case "DISPOSE":
            dispose();
            break;
    }
};
