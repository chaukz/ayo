
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Mesh } from "three";

interface CubeProps {
    position?: [number, number, number];
    rotation?: [number, number, number];
    scale?: [number, number, number];
    color?: string;
    animated?: boolean;
    rotationSpeed?: number;
}

export default function Cube({
                                 position = [0, 0, 0],
                                 rotation = [0, 0, 0],
                                 scale = [1, 1, 1],
                                 color = "blue",
                                 animated = false,
                                 rotationSpeed = 1,
                             }: CubeProps) {
    const meshRef = useRef<Mesh>(null);

    useFrame((_, delta) => {
        if (meshRef.current && animated) {
            meshRef.current.rotation.y += rotationSpeed * delta;
        }
    });

    return (
        <mesh
            ref={meshRef}
            position={position}
            rotation={rotation}
            scale={scale}
        >
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color={color} />
        </mesh>
    );
}
