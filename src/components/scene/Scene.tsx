
import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Bounds } from "@react-three/drei";

import Car from "./Car";
import { useSceneStore } from "../../store/useSceneStore";
import { Stats } from "@react-three/drei";
import GestureSceneController from "./GestureSceneController";

export default function Scene() {
    const deselectPart = useSceneStore(
        (state) => state.deselectPart
    );

    return (
        <Canvas
            camera={{
                position: [6, 3, 8],
                fov: 40,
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
                    margin={1.2}
                    maxDuration={0.8}
                >
                    <Car />
                </Bounds>
            </Suspense>

            <OrbitControls
                makeDefault
                enableDamping
 		dampingFactor={0.08}
    		rotateSpeed={0.7}
    		zoomSpeed={0.8}
    		enablePan={true}
   		maxPolarAngle={Math.PI / 2}
            />
            <GestureSceneController />
            <Stats />
        </Canvas>
    );
}
