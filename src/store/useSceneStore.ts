
import { create } from "zustand";
import type { ComponentInfo } from "../types/scene";
import type { GestureInteraction } from "../types/gestureInteraction";

interface SceneState {
    // Explosion state
    explosionAmount: number;
    setExplosionAmount: (amount: number) => void;
    explode: () => void;
    assemble: () => void;

    // Component interaction state
    selectedPart: string | null;
    mouseHoveredPart: string | null;
    gestureHoveredPart: string | null;
    isolated: boolean;

    // Component interaction actions
    selectPart: (id: string) => void;
    deselectPart: () => void;
    setMouseHoveredPart: (id: string | null) => void;
    setGestureHoveredPart: (id: string | null) => void;
    toggleIsolation: () => void;

    // Component registry
    components: ComponentInfo[];
    setComponents: (components: ComponentInfo[]) => void;

    // Camera state
    cameraAction: "focus" | "reset" | null;
    cameraRequestId: number;
    gestureInteraction: GestureInteraction | null;
    setGestureInteraction: (interaction: GestureInteraction | null) => void;

// Camera actions
    focusComponent: () => void;
    resetCamera: () => void;
}

export const useSceneStore = create<SceneState>((set) => ({
    // Explosion
    explosionAmount: 0,

    setExplosionAmount: (amount) =>
        set({
            explosionAmount: Math.max(0, Math.min(1, amount)),
        }),

    explode: () => set({ explosionAmount: 1 }),

    assemble: () => set({ explosionAmount: 0 }),

    // Component interaction
    selectedPart: null,
    mouseHoveredPart: null,
    gestureHoveredPart: null,
    isolated: false,

    selectPart: (id) =>
        set({
            selectedPart: id,
        }),

    deselectPart: () =>
        set({
            selectedPart: null,
            isolated: false,
        }),

    setMouseHoveredPart: (id) =>
        set({ mouseHoveredPart: id }),

    setGestureHoveredPart: (id) =>
        set({ gestureHoveredPart: id }),

    toggleIsolation: () =>
        set((state) => ({
            isolated: state.selectedPart
                ? !state.isolated
                : false,
        })),

    // Component registry
    components: [],

    setComponents: (components) =>
        set({ components }),

// Camera state
    cameraAction: null,
    cameraRequestId: 0,
    gestureInteraction: null,
    setGestureInteraction: (gestureInteraction) => set({ gestureInteraction }),

    focusComponent: () =>
        set((state) => ({
            cameraAction: "focus",
            cameraRequestId: state.cameraRequestId + 1,
        })),

    resetCamera: () =>
        set((state) => ({
            cameraAction: "reset",
            cameraRequestId: state.cameraRequestId + 1,
        })),}));
