
import { create } from "zustand";
import type { ComponentInfo } from "../types/scene";

interface SceneState {
    // Explosion state
    explosionAmount: number;
    setExplosionAmount: (amount: number) => void;
    explode: () => void;
    assemble: () => void;

    // Component interaction state
    selectedPart: string | null;
    hoveredPart: string | null;
    isolated: boolean;

    // Component interaction actions
    selectPart: (id: string) => void;
    deselectPart: () => void;
    setHoveredPart: (id: string | null) => void;
    toggleIsolation: () => void;

    // Component registry
    components: ComponentInfo[];
    setComponents: (components: ComponentInfo[]) => void;

    // Camera state
    cameraAction: "focus" | "reset" | null;
    cameraRequestId: number;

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
    hoveredPart: null,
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

    setHoveredPart: (id) =>
        set({
            hoveredPart: id,
        }),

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
