
import { useEffect } from "react";
import type { RefObject } from "react";

import type {
    GestureInteraction,
} from "../types/gestureInteraction";

import { usePointerStore } from "../store/usePointerStore";
import { mapPointer } from "../utils/gestures/mapPointer";
import { POINTER_CONFIG } from "../utils/gestures/pointerConfig";

export function useVirtualPointer(
    interactionRef: RefObject<GestureInteraction | null>,
    enabled: boolean
) {
    useEffect(() => {
        if (!enabled) {
            usePointerStore.getState().reset();
            return;
        }

        let animationFrame = 0;
        let lastTime = performance.now();

        function update(timestamp: number) {
            const delta = Math.min(
                (timestamp - lastTime) / 1000,
                0.1
            );

            lastTime = timestamp;

            const interaction = interactionRef.current;
            const store = usePointerStore.getState();

            const fresh =
                interaction !== null &&
                timestamp - interaction.timestamp <
                    POINTER_CONFIG.trackingTimeout;

            if (
                !fresh ||
                !interaction ||
                interaction.hands.length !== 1
            ) {
                if (store.visible) {
                    store.setVisible(false);
                }

                if (store.pinching) {
                    store.setPinching(false);
                }
            } else if (
                interaction.mode === "POINTING"
            ) {
                const target = mapPointer(
                    interaction.hands[0].pointer
                );

                const alpha =
                    1 - Math.exp(
                        -POINTER_CONFIG.smoothing * delta
                    );

                store.setPosition(
                    store.visible
                        ? {
                            x: store.position.x +
                                (target.x - store.position.x) *
                                alpha,

                            y: store.position.y +
                                (target.y - store.position.y) *
                                alpha,
                        }
                        : target
                );

                if (!store.visible) {
                    store.setVisible(true);
                }

                if (store.pinching) {
                    store.setPinching(false);
                }
            } else if (
                interaction.mode === "SELECTING"
            ) {
                // Freeze the pointer during selection.
                if (store.visible && !store.pinching) {
                    store.setPinching(true);
                }
            } else if (
                interaction.mode === "IDLE" &&
                interaction.hands[0].isPinching &&
                store.visible
            ) {
                // Preserve the pointer while the
                // state machine confirms the pinch.
            } else {
                if (store.visible) {
                    store.setVisible(false);
                }

                if (store.pinching) {
                    store.setPinching(false);
                }
            }

            animationFrame =
                requestAnimationFrame(update);
        }

        animationFrame =
            requestAnimationFrame(update);

        return () => {
            cancelAnimationFrame(animationFrame);
            usePointerStore.getState().reset();
        };
    }, [interactionRef, enabled]);
}

