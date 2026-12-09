
import type {
    FingerState,
    Point3D,
} from "../../types/gestures";

import { LANDMARK } from "./landmarks";
import { angleBetween, distance3D } from "./geometry";

function isFingerExtended(
    landmarks: Point3D[],
    mcp: number,
    pip: number,
    dip: number,
    tip: number
): boolean {
    const pipAngle = angleBetween(
        landmarks[mcp],
        landmarks[pip],
        landmarks[dip]
    );

    const dipAngle = angleBetween(
        landmarks[pip],
        landmarks[dip],
        landmarks[tip]
    );

    const directDistance = distance3D(
        landmarks[mcp],
        landmarks[tip]
    );

    const fingerLength =
        distance3D(landmarks[mcp], landmarks[pip]) +
        distance3D(landmarks[pip], landmarks[dip]) +
        distance3D(landmarks[dip], landmarks[tip]);

    const extensionRatio =
        directDistance / Math.max(fingerLength, 0.000001);

    return (
        pipAngle > 140 &&
        dipAngle > 130 &&
        extensionRatio > 0.85
    );
}

function isThumbExtended(
    landmarks: Point3D[]
): boolean {
    const angle = angleBetween(
        landmarks[LANDMARK.THUMB_MCP],
        landmarks[LANDMARK.THUMB_IP],
        landmarks[LANDMARK.THUMB_TIP]
    );

    const palmSize = distance3D(
        landmarks[LANDMARK.WRIST],
        landmarks[LANDMARK.MIDDLE_MCP]
    );

    const thumbDistance = distance3D(
        landmarks[LANDMARK.THUMB_TIP],
        landmarks[LANDMARK.INDEX_MCP]
    );

    return (
        angle > 150 &&
        thumbDistance > palmSize * 0.5
    );
}

export function detectFingers(
    landmarks: Point3D[]
): FingerState {
    return {
        thumb: isThumbExtended(landmarks),

        index: isFingerExtended(
            landmarks,
            LANDMARK.INDEX_MCP,
            LANDMARK.INDEX_PIP,
            LANDMARK.INDEX_DIP,
            LANDMARK.INDEX_TIP
        ),

        middle: isFingerExtended(
            landmarks,
            LANDMARK.MIDDLE_MCP,
            LANDMARK.MIDDLE_PIP,
            LANDMARK.MIDDLE_DIP,
            LANDMARK.MIDDLE_TIP
        ),

        ring: isFingerExtended(
            landmarks,
            LANDMARK.RING_MCP,
            LANDMARK.RING_PIP,
            LANDMARK.RING_DIP,
            LANDMARK.RING_TIP
        ),

        pinky: isFingerExtended(
            landmarks,
            LANDMARK.PINKY_MCP,
            LANDMARK.PINKY_PIP,
            LANDMARK.PINKY_DIP,
            LANDMARK.PINKY_TIP
        ),
    };
}

