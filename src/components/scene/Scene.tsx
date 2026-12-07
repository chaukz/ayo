
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import Cube from "./Cube";

export default function Scene() {
    return (
        <Canvas camera={{ position: [4, 3, 5], fov: 50 }}>
            <color attach="background" args={["#141820"]} />

            <ambientLight intensity={0.5} />
            <directionalLight position={[2, 5, 2]} intensity={1} />

            <gridHelper args={[20, 20]} />
            <axesHelper args={[3]} />

            <Cube
                position={[-2, 0.5, 0]}
                color="blue"
                animated
                rotationSpeed={1}
            />

            <Cube
                position={[0, 0.5, 0]}
                rotation={[0, Math.PI / 4, 0]}
                color="red"
            />

            <Cube
                position={[2, 0.75, 0]}
                scale={[1.5, 1.5, 1.5]}
                color="green"
                animated
                rotationSpeed={0.5}
            />

            <OrbitControls
                enableDamping
                minDistance={2}
                maxDistance={15}
            />
        </Canvas>
    );
}
