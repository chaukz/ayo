
import { Center, useGLTF } from "@react-three/drei";
import { useMemo } from "react";

import { useExplosion } from "../../hooks/useExplosion";
import InteractiveModel from "./InteractiveModel";
import CameraController from "./CameraController";

const MODEL_PATH = "/models/2002_toyota_mrs_custom.glb";

export default function Car() {
    const { scene } = useGLTF(MODEL_PATH);

    const model = useMemo(
        () => scene.clone(true),
        [scene]
    );

    useExplosion(model, 1.5);

    return (
        <Center top>
            <InteractiveModel model={model} />
            <CameraController model={model} />
        </Center>
    );
}

useGLTF.preload(MODEL_PATH);
