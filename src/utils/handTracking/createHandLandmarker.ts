
import {
    HandLandmarker,
} from "@mediapipe/tasks-vision";

export async function createHandLandmarker(): Promise<HandLandmarker> {
    const origin = self.location.origin;

    const vision = {
        wasmLoaderPath:
            `${origin}/mediapipe/wasm/vision_wasm_module_internal.js`,

        wasmBinaryPath:
            `${origin}/mediapipe/wasm/vision_wasm_module_internal.wasm`,
    };

    return HandLandmarker.createFromOptions(vision, {
        baseOptions: {
            modelAssetPath:
                `${origin}/models/mediapipe/hand_landmarker.task`,

            delegate: "CPU",
        },

        runningMode: "VIDEO",
        numHands: 2,

        minHandDetectionConfidence: 0.6,
        minHandPresenceConfidence: 0.6,
        minTrackingConfidence: 0.6,
    });
}
