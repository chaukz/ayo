
export interface ExplosionConfig {
    direction: [number, number, number];
    distance: number;
}

export const explosionConfig: Record<string, ExplosionConfig> = {
    "chassis": { direction: [0, 0, 0], distance: 0 },

    // Doors
    "left-door": { direction: [1, 0, 0], distance: 0.8 },
    "right-door": { direction: [-1, 0, 0], distance: 0.8 },

    // Bonnet and boot
    "hood": { direction: [0, 1, 0.2], distance: 0.7 },
    "boot": { direction: [0, 1, -0.3], distance: 0.7 },

    // Cabin
    "windows": { direction: [0, 1, 0], distance: 0.9 },
    "interior": { direction: [0, 1, 0], distance: 0.4 },
    "steering-wheel": { direction: [0, 1, 0.5], distance: 0.65 },

    // Bumpers
    "front-bumper": { direction: [0, 0, 1], distance: 0.8 },
    "rear-bumper": { direction: [0, 0, -1], distance: 0.8 },
    "front-bumper-support": { direction: [0, 0, 1], distance: 0.4 },
    "rear-bumper-support": { direction: [0, 0, -1], distance: 0.4 },

    // Fenders
    "front-left-fender": { direction: [1, 0.2, 0.3], distance: 0.6 },
    "front-right-fender": { direction: [-1, 0.2, 0.3], distance: 0.6 },
    "rear-fenders": { direction: [0, 1, -0.2], distance: 0.4 },
    "front-fender-support": { direction: [0, 0.5, 1], distance: 0.3 },
    "rear-fender-support": { direction: [0, 0.5, -1], distance: 0.3 },

    // Lights
    "left-headlight": { direction: [0.4, 0.3, 1], distance: 0.6 },
    "right-headlight": { direction: [-0.4, 0.3, 1], distance: 0.6 },
    "left-taillight": { direction: [0.4, 0.3, -1], distance: 0.6 },
    "right-taillight": { direction: [-0.4, 0.3, -1], distance: 0.6 },

    // Mirrors
    "left-mirror": { direction: [1, 0.7, 0], distance: 0.95 },
    "right-mirror": { direction: [-1, 0.7, 0], distance: 0.95 },

    // Other body components
    "side-skirts": { direction: [0, -1, 0], distance: 0.25 },
    "spoiler": { direction: [0, 1, -0.5], distance: 1.1 },
    "exhaust": { direction: [0, -0.3, -1], distance: 0.55 },

    // Wheels
    "front-left-wheel": { direction: [1, 0, 0], distance: 1.2 },
    "front-right-wheel": { direction: [-1, 0, 0], distance: 1.2 },
    "rear-left-wheel": { direction: [1, 0, 0], distance: 1.2 },
    "rear-right-wheel": { direction: [-1, 0, 0], distance: 1.2 },

    // Brake discs
    "front-left-brake-disc": { direction: [1, 0, 0], distance: 0.8 },
    "front-right-brake-disc": { direction: [-1, 0, 0], distance: 0.8 },
    "rear-left-brake-disc": { direction: [1, 0, 0], distance: 0.8 },
    "rear-right-brake-disc": { direction: [-1, 0, 0], distance: 0.8 },

    // Brake calipers
    "front-left-brake-caliper": { direction: [1, 0.4, 0], distance: 0.4 },
    "front-right-brake-caliper": { direction: [-1, 0.4, 0], distance: 0.4 },
    "rear-left-brake-caliper": { direction: [1, 0.4, 0], distance: 0.4 },
    "rear-right-brake-caliper": { direction: [-1, 0.4, 0], distance: 0.4 },
};

