
import { create } from "zustand";
import type { Point2D } from "../types/gestures";

interface PointerState {
    position: Point2D;
    visible: boolean;
    pinching: boolean;

    setPosition: (position: Point2D) => void;
    setVisible: (visible: boolean) => void;
    setPinching: (pinching: boolean) => void;
    reset: () => void;
}

export const usePointerStore = create<PointerState>(
    (set) => ({
        position: {
            x: 0.5,
            y: 0.5,
        },

        visible: false,
        pinching: false,

        setPosition: (position) => set({ position }),

        setVisible: (visible) => set({ visible }),

        setPinching: (pinching) => set({ pinching }),

        reset: () => set({
            position: {
                x: 0.5,
                y: 0.5,
            },
            visible: false,
            pinching: false,
        }),
    })
);

