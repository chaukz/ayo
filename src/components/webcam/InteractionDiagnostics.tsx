
import { useEffect, useState } from "react";
import type { RefObject } from "react";

import type {
    GestureInteraction,
    InteractionMode,
} from "../../types/gestureInteraction";

interface Props {
    interactionRef: RefObject<GestureInteraction | null>;
}

const MODE_LABELS: Record<InteractionMode, string> = {
    IDLE: "Idle",
    POINTING: "Pointing",
    SELECTING: "Selecting",
    ORBITING: "Orbiting",
    PANNING: "Panning",
    EXPLODING: "Exploded View",
    ZOOMING: "Zooming",
};

const MODE_DESCRIPTIONS: Record<
    InteractionMode,
    string
> = {
    IDLE: "Waiting for gesture",
    POINTING: "Move virtual pointer",
    SELECTING: "Select component",
    ORBITING: "Rotate camera",
    PANNING: "Pan camera",
    EXPLODING: "Explode or reassemble",
    ZOOMING: "Adjust camera distance",
};

export default function InteractionDiagnostics({
    interactionRef,
}: Props) {
    const [mode, setMode] =
        useState<InteractionMode>("IDLE");

    useEffect(() => {
        const interval = window.setInterval(() => {
            const interaction = interactionRef.current;

            const isFresh =
                interaction &&
                performance.now() - interaction.timestamp < 500;

            setMode(
                isFresh ? interaction.mode : "IDLE"
            );
        }, 50);

        return () => {
            window.clearInterval(interval);
        };
    }, [interactionRef]);

    return (
        <div className="interaction-diagnostics">
            <div className="interaction-header">
                <span>Interaction Mode</span>

                <span
                    className={
                        `interaction-indicator ${
                            mode !== "IDLE"
                                ? "active"
                                : ""
                        }`
                    }
                />
            </div>

            <strong
                className={
                    `interaction-mode ${
                        mode !== "IDLE"
                            ? "active"
                            : ""
                    }`
                }
            >
                {MODE_LABELS[mode]}
            </strong>

            <span className="interaction-description">
                {MODE_DESCRIPTIONS[mode]}
            </span>
        </div>
    );
}

