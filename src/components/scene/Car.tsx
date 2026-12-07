
import { Center, useGLTF } from "@react-three/drei";
import { useMemo } from "react";
import { useExplosion } from "../../hooks/useExplosion";

const MODEL_PATH = "/models/2002_toyota_mrs_custom.glb";

export default function Car() {
    const { scene } = useGLTF(MODEL_PATH);

    const model = useMemo(() => scene.clone(true), [scene]);

    useExplosion(model, 1.5);

    return (
        <Center top>
            <primitive object={model} />
        </Center>
    );
}

useGLTF.preload(MODEL_PATH);
