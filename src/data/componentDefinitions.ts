
export interface ComponentDefinition {
    id: string;
    name: string;
    description: string;
    prefixes?: string[];
}

export const componentDefinitions: ComponentDefinition[] = [
    {
        id: "left-door",
        name: "Left Door",
        description: "Left door assembly, including glass and interior trim.",
        prefixes: [
            "NDoorL4_",
            "NDoorL_Glass4_",
        ],
    },
    {
        id: "right-door",
        name: "Right Door",
        description: "Right door assembly, including glass and interior trim.",
        prefixes: [
            "NDoorR4_",
            "NDoorR_Glass4_",
        ],
    },
    {
        id: "hood",
        name: "Bonnet",
        description: "Front bonnet covering the engine compartment.",
        prefixes: [
            "NHood6_",
        ],
    },
    {
        id: "chassis",
        name: "Chassis",
        description: "Structural frame supporting the vehicle body and components.",
        prefixes: ["NChassis6_"],
    },
    {
        id: "windows",
        name: "Windows",
        description: "Vehicle glass panels fitted around the cabin.",
        prefixes: ["NGlass6_"],
    },
    {
        id: "steering-wheel",
        name: "Steering Wheel",
        description: "Driver control used to steer the front wheels.",
        prefixes: ["NSteeringWheel5_"],
    },
    {
        id: "interior",
        name: "Interior",
        description: "Cabin trim and interior fittings.",
        prefixes: ["NInterior5_"],
    },
    {
        id: "boot",
        name: "Boot",
        description: "Rear body panel enclosing the luggage compartment.",
        prefixes: ["NBoot6_"],
    },
    {
        id: "front-bumper",
        name: "Front Bumper",
        description: "Front impact cover fitted across the nose.",
        prefixes: ["NBumperF6_"],
    },
    {
        id: "rear-bumper",
        name: "Rear Bumper",
        description: "Rear impact cover fitted across the tail.",
        prefixes: ["NBumperR6_"],
    },
    {
        id: "front-bumper-support",
        name: "Front Bumper Support",
        description: "Structural mounting support for the front bumper.",
        prefixes: ["NBumperChassisF6_"],
    },
    {
        id: "rear-bumper-support",
        name: "Rear Bumper Support",
        description: "Structural mounting support for the rear bumper.",
        prefixes: ["NBumperChassisR6_"],
    },
    {
        id: "exhaust",
        name: "Exhaust",
        description: "Exhaust pipes that route engine gases to the rear.",
        prefixes: ["NExhausts6_"],
    },
    {
        id: "front-left-fender",
        name: "Front Left Fender",
        description: "Left front body panel surrounding the wheel opening.",
        prefixes: ["NFenderFL6_"],
    },
    {
        id: "front-right-fender",
        name: "Front Right Fender",
        description: "Right front body panel surrounding the wheel opening.",
        prefixes: ["NFenderFR6_"],
    },
    {
        id: "rear-fenders",
        name: "Rear Fenders",
        description: "Rear body panels surrounding the wheel openings.",
        prefixes: ["NFendersR6_"],
    },
    {
        id: "front-fender-support",
        name: "Front Fender Support",
        description: "Structural support for the front fenders.",
        prefixes: ["NFendersChassisF6_"],
    },
    {
        id: "rear-fender-support",
        name: "Rear Fender Support",
        description: "Structural support for the rear fenders.",
        prefixes: ["NFendersChassisR6_"],
    },
    {
        id: "left-headlight",
        name: "Left Headlight",
        description: "Left front lamp assembly for road illumination.",
        prefixes: ["NHeadLightL6_"],
    },
    {
        id: "right-headlight",
        name: "Right Headlight",
        description: "Right front lamp assembly for road illumination.",
        prefixes: ["NHeadLightR6_"],
    },
    {
        id: "left-mirror",
        name: "Left Mirror",
        description: "Left side mirror and its mounting base.",
        prefixes: ["NMirrorL6_", "NMirrorBaseL5_"],
    },
    {
        id: "right-mirror",
        name: "Right Mirror",
        description: "Right side mirror and its mounting base.",
        prefixes: ["NMirrorR6_", "NMirrorBaseR5_"],
    },
    {
        id: "side-skirts",
        name: "Side Skirts",
        description: "Lower body panels fitted along both sides.",
        prefixes: ["NSkirts6_"],
    },
    {
        id: "spoiler",
        name: "Spoiler",
        description: "Rear aerodynamic wing mounted above the boot.",
        prefixes: ["NSpoiler6_"],
    },
    {
        id: "left-taillight",
        name: "Left Taillight",
        description: "Left rear lamp assembly for tail and brake lights.",
        prefixes: ["NTailLightL6_"],
    },
    {
        id: "right-taillight",
        name: "Right Taillight",
        description: "Right rear lamp assembly for tail and brake lights.",
        prefixes: ["NTailLightR6_"],
    },
    {
        id: "front-left-wheel",
        name: "Front Left Wheel",
        description: "Front left tyre, rim and rim fittings.",
    },
    {
        id: "front-right-wheel",
        name: "Front Right Wheel",
        description: "Front right tyre, rim and rim fittings.",
    },
    {
        id: "rear-left-wheel",
        name: "Rear Left Wheel",
        description: "Rear left tyre, rim and rim fittings.",
    },
    {
        id: "rear-right-wheel",
        name: "Rear Right Wheel",
        description: "Rear right tyre, rim and rim fittings.",
    },
    {
        id: "front-left-brake-disc",
        name: "Front Left Brake Disc",
        description: "Front left brake disc and rotor.",
    },
    {
        id: "front-right-brake-disc",
        name: "Front Right Brake Disc",
        description: "Front right brake disc and rotor.",
    },
    {
        id: "rear-left-brake-disc",
        name: "Rear Left Brake Disc",
        description: "Rear left brake disc and rotor.",
    },
    {
        id: "rear-right-brake-disc",
        name: "Rear Right Brake Disc",
        description: "Rear right brake disc and rotor.",
    },
    {
        id: "front-left-brake-caliper",
        name: "Front Left Brake Caliper",
        description: "Front left brake caliper and fittings.",
    },
    {
        id: "front-right-brake-caliper",
        name: "Front Right Brake Caliper",
        description: "Front right brake caliper and fittings.",
    },
    {
        id: "rear-left-brake-caliper",
        name: "Rear Left Brake Caliper",
        description: "Rear left brake caliper and fittings.",
    },
    {
        id: "rear-right-brake-caliper",
        name: "Rear Right Brake Caliper",
        description: "Rear right brake caliper and fittings.",
    },
];

export function findComponent(meshName: string) {
    const normalizedName = meshName.replace(/^N:/, "N");

    return componentDefinitions.find((component) =>
        component.prefixes?.some((prefix) =>
            normalizedName.startsWith(prefix)
        ) ?? false
    );
}

