
import { useEffect, useState } from "react";
import type { RefObject } from "react";

import type {
    HandLandmarkerResult,
} from "@mediapipe/tasks-vision";

import {
    getHandTrackingInfo,
} from "../utils/handTracking/getHandTrackingInfo";

import type {
    HandTrackingInfo,
} from "../utils/handTracking/getHandTrackingInfo";

interface TrackingDiagnostics extends HandTrackingInfo {
    inferenceTime: number;
}

const EMPTY_DIAGNOSTICS: TrackingDiagnostics = {
    handCount: 0,
    hands: [],
    inferenceTime: 0,
};

export function useHandTrackingInfo(
    resultRef: RefObject<HandLandmarkerResult | null>,
    inferenceTimeRef: RefObject<number>,
    enabled: boolean
) {
    const [diagnostics, setDiagnostics] =
        useState<TrackingDiagnostics>(EMPTY_DIAGNOSTICS);

    useEffect(() => {
        if (!enabled) return;

        const interval = window.setInterval(() => {
            const info = getHandTrackingInfo(
                resultRef.current
            );

            setDiagnostics({
                ...info,
                inferenceTime: inferenceTimeRef.current,
            });
        }, 250);

        return () => {
            window.clearInterval(interval);
        };
    }, [resultRef, inferenceTimeRef, enabled]);

    return enabled
        ? diagnostics
        : EMPTY_DIAGNOSTICS;
}

