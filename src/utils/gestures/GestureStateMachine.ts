import type { RecognizedHand } from "../../types/gestures";

import type {
  GestureInteraction,
  GestureMachineState,
} from "../../types/gestureInteraction";

import { resolveInteraction } from "./resolveInteraction";
import { GESTURE_CONFIG } from "./gestureConfig";

export class GestureStateMachine {
  private state: GestureMachineState = {
    mode: "IDLE",
    candidateMode: "IDLE",
    candidateSince: 0,
    activatedAt: 0,
  };

  private releaseSince: number | null = null;
  private lastTimestamp: number | null = null;

  update(
    hands: RecognizedHand[],
    timestamp: number
  ): GestureInteraction {
    // Reset after a tracking interruption.
    if (
      this.lastTimestamp !== null &&
      timestamp - this.lastTimestamp >
        GESTURE_CONFIG.trackingTimeout
    ) {
      this.reset();
    }

    this.lastTimestamp = timestamp;

    const requestedMode = resolveInteraction(hands);

    // Maintain the currently locked interaction.
    if (this.state.mode !== "IDLE") {
      if (requestedMode === this.state.mode) {
        this.releaseSince = null;

        return {
          mode: this.state.mode,
          hands,
          timestamp,
        };
      }

      // Start the release timer.
      if (this.releaseSince === null) {
        this.releaseSince = timestamp;
      }

      const releaseElapsed =
        timestamp - this.releaseSince;

      // Suspend movement during recognition uncertainty.
      if (
        releaseElapsed < GESTURE_CONFIG.releaseDelay
      ) {
        return {
          mode: "IDLE",
          hands,
          timestamp,
        };
      }

      // Release the locked interaction.
      this.state.mode = "IDLE";
      this.state.candidateMode = "IDLE";
      this.state.candidateSince = timestamp;
      this.state.activatedAt = 0;
      this.releaseSince = null;
    }

    // No valid gesture.
    if (requestedMode === "IDLE") {
      this.state.candidateMode = "IDLE";
      this.state.candidateSince = timestamp;

      return {
        mode: "IDLE",
        hands,
        timestamp,
      };
    }

    // Register a new candidate interaction.
    if (requestedMode !== this.state.candidateMode) {
      this.state.candidateMode = requestedMode;
      this.state.candidateSince = timestamp;
    }

    const elapsed =
      timestamp - this.state.candidateSince;

    const activationDelay =
      GESTURE_CONFIG.activationDelay[requestedMode];

    // Activate only after confirmation.
    if (elapsed >= activationDelay) {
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

    this.releaseSince = null;
    this.lastTimestamp = null;
  }
}
