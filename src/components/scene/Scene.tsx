
import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Bounds, Html } from "@react-three/drei";
import Car from "./Car";

export default function Scene() {
        return (
            <Canvas camera={{ position: [6, 4, 8], fov: 50 }}>
                    <color attach="background" args={["#141820"]} />

                    <ambientLight intensity={1.5} />
                    <directionalLight position={[5, 8, 5]} intensity={3} />
                    <directionalLight position={[-5, 3, -5]} intensity={1} />

                    <gridHelper args={[30, 30]} />

                    <Suspense fallback={<Html center>Loading car...</Html>}>
                            <Bounds fit clip observe margin={1.5}>
                                    <Car />
                            </Bounds>
                    </Suspense>

                    <OrbitControls makeDefault enableDamping />
            </Canvas>
        );
}
