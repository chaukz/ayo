
import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Bounds } from "@react-three/drei";

import Car from "./Car";
import { useSceneStore } from "../../store/useSceneStore";

export default function Scene() {
    const deselectPart = useSceneStore(
        (state) => state.deselectPart
    );

    return (
        <Canvas
            camera={{
                position: [6, 4, 8],
                fov: 50,
            }}
            onPointerMissed={deselectPart}
        >
            <color
                attach="background"
                args={["#141820"]}
            />

            <ambientLight intensity={1.5} />

            <directionalLight
                position={[5, 8, 5]}
                intensity={3}
            />

            <directionalLight
                position={[-5, 3, -5]}
                intensity={1}
            />

            <gridHelper args={[30, 30]} />

            <Suspense fallback={null}>
                <Bounds
                    fit
                    clip
                    margin={1.5}
                    maxDuration={0.8}
                >
                    <Car />
                </Bounds>
            </Suspense>

            <OrbitControls
                makeDefault
                enableDamping
            />
        </Canvas>
    );
}
