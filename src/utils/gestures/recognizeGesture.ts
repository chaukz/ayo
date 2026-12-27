
import type {
    FingerState,
    GestureType,
    Handedness,
    Point3D,
    RecognizedHand,
} from "../../types/gestures";

import { LANDMARK } from "./landmarks";
import { distance3D } from "./geometry";
import { detectFingers } from "./detectFingers";
import { GESTURE_CONFIG } from "./gestureConfig";

function classifyGesture(
    fingers: FingerState,
    isPinching: boolean
): GestureType {
    const {
        thumb,
        index,
        middle,
        ring,
        pinky,
    } = fingers;

    if (isPinching) {
        return "PINCH";
    }

    if (thumb && index && middle && ring && pinky) {
        return "OPEN_PALM";
    }

    if (index && middle && !ring && !pinky) {
        return "TWO_FINGERS";
    }

    if (index && !middle && !ring && !pinky) {
        return "POINT";
    }

    if (!index && !middle && !ring && !pinky) {
        return "FIST";
    }

    return "NONE";
}

export function recognizeGesture(
    landmarks: Point3D[],
    worldLandmarks: Point3D[],
    handedness: Handedness,
    wasPinching = false
): RecognizedHand | null {

    if (landmarks.length < 21) return null;

    const geometryLandmarks =
        worldLandmarks.length >= 21
            ? worldLandmarks
            : landmarks;

    const fingers = detectFingers(
        geometryLandmarks
    );

    const palmSize = distance3D(
        geometryLandmarks[LANDMARK.WRIST],
        geometryLandmarks[LANDMARK.MIDDLE_MCP]
    );

    const pinchDistance = distance3D(
        geometryLandmarks[LANDMARK.THUMB_TIP],
        geometryLandmarks[LANDMARK.INDEX_TIP]
    ) / Math.max(palmSize, 0.000001);

    const isPinching = wasPinching
        ? pinchDistance < GESTURE_CONFIG.pinch.exitThreshold
        : pinchDistance < GESTURE_CONFIG.pinch.enterThreshold;

    const gesture = classifyGesture(
        fingers,
        isPinching
    );

    const indexTip =
        landmarks[LANDMARK.INDEX_TIP];

    const palmIndices = [
        LANDMARK.WRIST,
        LANDMARK.INDEX_MCP,
        LANDMARK.MIDDLE_MCP,
        LANDMARK.RING_MCP,
        LANDMARK.PINKY_MCP,
    ];

    const palmCenter = palmIndices.reduce(
        (center, index) => ({
            x: center.x + landmarks[index].x / 5,
            y: center.y + landmarks[index].y / 5,
            z: center.z + landmarks[index].z / 5,
        }),
        { x: 0, y: 0, z: 0 }
    );

    return {
        handedness,
        gesture,
        fingers,

        pointer: {
            x: 1 - indexTip.x,
            y: indexTip.y,
        },

        palmCenter: {
            ...palmCenter,
            x: 1 - palmCenter.x,
        },

        pinchDistance,
        isPinching,
    };
}

