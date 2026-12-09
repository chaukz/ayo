
import type {
    RecognizedHand,
} from "../../types/gestures";

import type {
    InteractionMode,
} from "../../types/gestureInteraction";

export function resolveInteraction(
    hands: RecognizedHand[]
): InteractionMode {
    if (hands.length === 0) {
        return "IDLE";
    }

    if (hands.length === 2) {
        const [first, second] = hands;

        if (
            first.gesture === "OPEN_PALM" &&
            second.gesture === "OPEN_PALM"
        ) {
            return "EXPLODING";
        }

        if (
            first.gesture === "PINCH" &&
            second.gesture === "PINCH"
        ) {
            return "ZOOMING";
        }

        return "IDLE";
    }

    const hand = hands[0];

    switch (hand.gesture) {
        case "POINT":
            return "POINTING";

        case "PINCH":
            return "SELECTING";

        case "FIST":
            return "ORBITING";

        case "TWO_FINGERS":
            return "PANNING";

        default:
            return "IDLE";
    }
}

