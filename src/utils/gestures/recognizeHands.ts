
import type {
    HandLandmarkerResult,
} from "@mediapipe/tasks-vision";

import type {
    Handedness,
    RecognizedHand,
} from "../../types/gestures";

import { recognizeGesture } from "./recognizeGesture";

export function recognizeHands(
    result: HandLandmarkerResult,
    previousHands: RecognizedHand[] = []
): RecognizedHand[] {
    const hands: RecognizedHand[] = [];

    result.landmarks.forEach((landmarks, index) => {
        const category =
            result.handedness[index]?.[0];

        const label = category?.categoryName;

        const handedness: Handedness =
            label === "Left" || label === "Right"
                ? label
                : "Unknown";

        const previousHand =
            handedness !== "Unknown"
                ? previousHands.find(
                    hand => hand.handedness === handedness
                )
                : undefined;

        const hand = recognizeGesture(
            landmarks,
            result.worldLandmarks[index] ?? [],
            handedness,
            previousHand?.isPinching ?? false
        );

        if (hand) {
            hands.push(hand);
        }
    });

    return hands;
}
