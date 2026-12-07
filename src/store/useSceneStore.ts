
import { create } from "zustand";

interface SceneState {
    explosionAmount: number;
    setExplosionAmount: (amount: number) => void;
    explode: () => void;
    assemble: () => void;
}

export const useSceneStore = create<SceneState>((set) => ({
    explosionAmount: 0,

    setExplosionAmount: (amount) =>
        set({
            explosionAmount: Math.max(0, Math.min(1, amount)),
        }),

    explode: () => set({ explosionAmount: 1 }),

    assemble: () => set({ explosionAmount: 0 }),
}));
