
import {
    FilesetResolver,
    HandLandmarker,
} from "@mediapipe/tasks-vision";

export async function createHandLandmarker(): Promise<HandLandmarker> {
    const vision = await FilesetResolver.forVisionTasks(
        "/mediapipe/wasm"
    );

    return HandLandmarker.createFromOptions(vision, {
        baseOptions: {
            modelAssetPath:
                "/models/mediapipe/hand_landmarker.task",
            delegate: "CPU",
        },

        runningMode: "VIDEO",

        numHands: 2,

        minHandDetectionConfidence: 0.6,
        minHandPresenceConfidence: 0.6,
        minTrackingConfidence: 0.6,
    });
}

