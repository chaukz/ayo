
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

const TRACKING_TIMEOUT = 500;
const MIN_CONFIRMATION_SAMPLES = 2;

export class GestureStateMachine {
    private state: GestureMachineState = {
        mode: "IDLE",
        candidateMode: "IDLE",
        candidateSince: 0,
        activatedAt: 0,
    };

    private candidateSamples = 0;

    private lastTimestamp: number | null = null;

    update(
        hands: RecognizedHand[],
        timestamp: number
    ): GestureInteraction {
        if (
            this.lastTimestamp !== null &&
            (
                timestamp - this.lastTimestamp >
                TRACKING_TIMEOUT ||
                timestamp < this.lastTimestamp
            )
        ) {
            this.reset();
        }

        this.lastTimestamp = timestamp;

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
            this.state.activatedAt = 0;

            this.candidateSamples = 1;
        } else {
            this.candidateSamples++;
        }

        const elapsed =
            timestamp - this.state.candidateSince;

        const requiredDelay =
            ACTIVATION_DELAY[requestedMode];

        const confirmed =
            elapsed >= requiredDelay &&
            this.candidateSamples >=
            MIN_CONFIRMATION_SAMPLES;

        if (
            confirmed &&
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

        this.candidateSamples = 0;
        this.lastTimestamp = null;
    }
}
