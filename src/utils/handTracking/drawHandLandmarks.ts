
import {
    DrawingUtils,
    HandLandmarker,
} from "@mediapipe/tasks-vision";

import type {
    HandLandmarkerResult,
} from "@mediapipe/tasks-vision";

export function drawHandLandmarks(
    canvas: HTMLCanvasElement,
    video: HTMLVideoElement,
    result: HandLandmarkerResult | null
) {
    if (!video.videoWidth || !video.videoHeight) return;

    if (
        canvas.width !== video.videoWidth ||
        canvas.height !== video.videoHeight
    ) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
    }

    const context = canvas.getContext("2d");

    if (!context) return;

    context.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    if (!result) return;

    const drawingUtils = new DrawingUtils(context);

    result.landmarks.forEach((landmarks) => {
        drawingUtils.drawConnectors(
            landmarks,
            HandLandmarker.HAND_CONNECTIONS,
            {
                color: "#22c55e",
                lineWidth: 2,
            }
        );

        drawingUtils.drawLandmarks(landmarks, {
            color: "#ffffff",
            fillColor: "#22c55e",
            radius: 3,
            lineWidth: 1,
        });
    });
}

