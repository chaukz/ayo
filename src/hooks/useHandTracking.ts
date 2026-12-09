
import { useEffect, useRef, useState } from "react";
import type { RefObject } from "react";

import type {
    HandLandmarker,
    HandLandmarkerResult,
} from "@mediapipe/tasks-vision";

import { createHandLandmarker } from "../utils/handTracking/createHandLandmarker";

export function useHandTracking(
    videoRef: RefObject<HTMLVideoElement | null>,
    enabled: boolean
) {
    const landmarkerRef = useRef<HandLandmarker | null>(null);

    const resultRef = useRef<HandLandmarkerResult | null>(null);

    const [isReady, setIsReady] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!enabled) return;

        let cancelled = false;
        let animationFrame = 0;
        let lastVideoTime = -1;
        let lastDetectionTime = 0;

        // Limit detection to approximately 20 FPS.
        const detectionInterval = 100;

        async function initialize() {
            try {
                setError(null);

                const landmarker = await createHandLandmarker();

                if (cancelled) {
                    landmarker.close();
                    return;
                }

                landmarkerRef.current = landmarker;

                setIsReady(true);

                animationFrame = requestAnimationFrame(detect);
            } catch (err) {
                if (cancelled) return;

                setError(
                    err instanceof Error
                        ? err.message
                        : "Hand tracking initialization failed."
                );
            }
        }

        function detect(timestamp: number) {
            if (cancelled) return;

            const video = videoRef.current;
            const landmarker = landmarkerRef.current;

            if (
                video &&
                landmarker &&
                video.readyState >= 2 &&
                video.currentTime !== lastVideoTime &&
                timestamp - lastDetectionTime >= detectionInterval
            ) {
                lastVideoTime = video.currentTime;
                lastDetectionTime = timestamp;

                try {
                    resultRef.current = landmarker.detectForVideo(
                        video,
                        timestamp
                    );
                } catch (err) {
                    setError(
                        err instanceof Error
                            ? err.message
                            : "Hand detection failed."
                    );
                    resultRef.current = null;
                    setIsReady(false);
                    return;
                }
            }

            animationFrame = requestAnimationFrame(detect);
        }

        void initialize();

        return () => {
            cancelled = true;

            cancelAnimationFrame(animationFrame);

            landmarkerRef.current?.close();
            landmarkerRef.current = null;
            resultRef.current = null;
        };
    }, [videoRef, enabled]);

    return {
        resultRef,
        isReady: enabled && isReady && !error,
        error: enabled ? error : null,
    };
}

