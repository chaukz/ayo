
import { useEffect, useRef, useState } from "react";
import type { RefObject } from "react";

import type {
    HandLandmarkerResult,
} from "@mediapipe/tasks-vision";

import type {
    HandTrackingWorkerRequest,
    HandTrackingWorkerResponse,
} from "../types/handTracking";
import type { RecognizedHand } from "../types/gestures";
import type { GestureInteraction } from "../types/gestureInteraction";
import { useSceneStore } from "../store/useSceneStore";

export function useHandTracking(
    videoRef: RefObject<HTMLVideoElement | null>,
    enabled: boolean
) {
    const workerRef = useRef<Worker | null>(null);

    const resultRef =
        useRef<HandLandmarkerResult | null>(null);

    const gesturesRef = useRef<RecognizedHand[]>([]);
    const interactionRef =
        useRef<GestureInteraction | null>(null);

    const inferenceTimeRef = useRef(0);

    const [isReady, setIsReady] = useState(false);
    const [error, setError] = useState<string | null>(
        null
    );

    useEffect(() => {
        if (!enabled) return;

        let cancelled = false;
        let ready = false;
        let busy = false;

        let animationFrame = 0;
        let lastVideoTime = -1;
        let lastDetectionTime = 0;

        const detectionInterval = 100;

        const worker = new Worker(
            new URL(
                "../workers/handTracking.worker.ts",
                import.meta.url
            ),
            { type: "module" }
        );

        workerRef.current = worker;

        function send(
            message: HandTrackingWorkerRequest,
            transfer: Transferable[] = []
        ) {
            worker.postMessage(message, transfer);
        }

        function fail(message: string) {
            if (cancelled) return;

            ready = false;
            busy = false;

            resultRef.current = null;
            gesturesRef.current = [];
            interactionRef.current = null;
            useSceneStore.getState().setGestureInteraction(null);

            cancelAnimationFrame(animationFrame);

            setError(message);
            setIsReady(false);

            worker.terminate();
        }

        worker.onmessage = (
            event: MessageEvent<HandTrackingWorkerResponse>
        ) => {
            if (cancelled) return;

            const message = event.data;

            switch (message.type) {
                case "READY":
                    if (ready) break;

                    ready = true;

                    setError(null);
                    setIsReady(true);

                    animationFrame =
                        requestAnimationFrame(detect);

                    break;

                case "RESULT":
                    resultRef.current = message.result;

                    gesturesRef.current = message.gestures;

                    interactionRef.current = message.interaction;
                    useSceneStore.getState().setGestureInteraction(message.interaction);

                    inferenceTimeRef.current =
                        message.inferenceTime;

                    busy = false;
                    break;

                case "ERROR":
                    fail(message.error);
                    break;

                case "DISPOSED":
                    worker.terminate();
                    break;
            }
        };

        worker.onerror = (event) => {
            fail(
                event.message ||
                "Hand tracking worker failed."
            );
        };

        worker.onmessageerror = () => {
            fail("Unable to read worker response.");
        };

        async function submitFrame(
            video: HTMLVideoElement,
            timestamp: number
        ) {
            let frame: ImageBitmap | null = null;

            try {
                frame = await createImageBitmap(video);

                if (cancelled || !ready) return;

                send(
                    {
                        type: "DETECT",
                        frame,
                        timestamp,
                    },
                    [frame]
                );

                // Ownership now belongs to the worker.
                frame = null;
            } catch (err) {
                fail(
                    err instanceof Error
                        ? err.message
                        : "Frame transfer failed."
                );
            } finally {
                frame?.close();
            }
        }

        function detect(timestamp: number) {
            if (cancelled || !ready) return;

            const video = videoRef.current;

            if (
                video &&
                video.readyState >= 2 &&
                !busy &&
                video.currentTime !== lastVideoTime &&
                timestamp - lastDetectionTime >=
                detectionInterval
            ) {
                busy = true;

                lastVideoTime = video.currentTime;
                lastDetectionTime = timestamp;

                void submitFrame(video, timestamp);
            }

            animationFrame =
                requestAnimationFrame(detect);
        }

        send({ type: "INIT" });

        return () => {
            cancelled = true;
            ready = false;

            cancelAnimationFrame(animationFrame);

            worker.terminate();

            workerRef.current = null;
            resultRef.current = null;
            gesturesRef.current = [];
            inferenceTimeRef.current = 0;
            interactionRef.current = null;
            useSceneStore.getState().setGestureInteraction(null);

            setIsReady(false);
            setError(null);
        };
    }, [videoRef, enabled]);

    return {
        resultRef,
        gesturesRef,
        interactionRef,
        inferenceTimeRef,
        isReady: enabled && isReady && !error,
        error: enabled ? error : null,
    };
}
