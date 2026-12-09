
import type {
    RecognizedHand,
} from "../../types/gestures";

import type {
    GestureMachineState,
    GestureInteraction,
    InteractionMode,
} from "../../types/gestureInteraction";

import { resolveInteraction } from "./resolveInteraction";

const ACTIVATION_DELAY: Record<
    InteractionMode,
    number
> = {
    IDLE: 0,
    POINTING: 100,
    SELECTING: 100,
    ORBITING: 200,
    PANNING: 200,
    EXPLODING: 250,
    ZOOMING: 250,
};

export class GestureStateMachine {
    private state: GestureMachineState = {
        mode: "IDLE",
        candidateMode: "IDLE",
        candidateSince: 0,
        activatedAt: 0,
    };

    update(
        hands: RecognizedHand[],
        timestamp: number
    ): GestureInteraction {
        const requestedMode =
            resolveInteraction(hands);

        if (requestedMode === "IDLE") {
            this.reset();

            return {
                mode: "IDLE",
                hands,
                timestamp,
            };
        }

        if (
            requestedMode !==
            this.state.candidateMode
        ) {
            this.state.candidateMode =
                requestedMode;

            this.state.candidateSince =
                timestamp;

            this.state.mode = "IDLE";
        }

        const elapsed =
            timestamp - this.state.candidateSince;

        const requiredDelay =
            ACTIVATION_DELAY[requestedMode];

        if (
            elapsed >= requiredDelay &&
            this.state.mode !== requestedMode
        ) {
            this.state.mode = requestedMode;

            this.state.activatedAt = timestamp;
        }

        return {
            mode: this.state.mode,
            hands,
            timestamp,
        };
    }

    getState(): GestureMachineState {
        return { ...this.state };
    }

    reset(): void {
        this.state = {
            mode: "IDLE",
            candidateMode: "IDLE",
            candidateSince: 0,
            activatedAt: 0,
        };
    }
}

