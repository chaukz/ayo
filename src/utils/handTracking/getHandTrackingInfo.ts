
import type {
    HandLandmarkerResult,
} from "@mediapipe/tasks-vision";

export interface DetectedHand {
    index: number;
    handedness: "Left" | "Right" | "Unknown";
    confidence: number;
}

export interface HandTrackingInfo {
    handCount: number;
    hands: DetectedHand[];
}

export function getHandTrackingInfo(
    result: HandLandmarkerResult | null
): HandTrackingInfo {
    if (!result) {
        return {
            handCount: 0,
            hands: [],
        };
    }

    const hands: DetectedHand[] =
        result.landmarks.map((_, index) => {
            const category =
                result.handedness[index]?.[0];

            const label = category?.categoryName;

            return {
                index,
                handedness:
                    label === "Left" || label === "Right"
                        ? label
                        : "Unknown",

                confidence: category?.score ?? 0,
            };
        });

    return {
        handCount: hands.length,
        hands,
    };
}

