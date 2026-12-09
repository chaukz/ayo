
import { useEffect, useRef } from "react";
import type { RefObject } from "react";

import type {
    HandLandmarkerResult,
} from "@mediapipe/tasks-vision";

import { drawHandLandmarks } from "../utils/handTracking/drawHandLandmarks";

export function useHandOverlay(
    videoRef: RefObject<HTMLVideoElement | null>,
    resultRef: RefObject<HandLandmarkerResult | null>,
    enabled: boolean
) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;

        if (!canvas) return;

        if (!enabled) {
            canvas.getContext("2d")?.clearRect(
                0,
                0,
                canvas.width,
                canvas.height
            );

            return;
        }

        let animationFrame = 0;

        let previousResult:
            HandLandmarkerResult | null = null;

        function render() {
            const video = videoRef.current;
            const canvas = canvasRef.current;
            const result = resultRef.current;

            if (
                video &&
                canvas &&
                result !== previousResult
            ) {
                drawHandLandmarks(
                    canvas,
                    video,
                    result
                );

                previousResult = result;
            }

            animationFrame =
                requestAnimationFrame(render);
        }

        animationFrame =
            requestAnimationFrame(render);

        return () => {
            cancelAnimationFrame(animationFrame);

            canvas.getContext("2d")?.clearRect(
                0,
                0,
                canvas.width,
                canvas.height
            );
        };
    }, [videoRef, resultRef, enabled]);

    return canvasRef;
}

