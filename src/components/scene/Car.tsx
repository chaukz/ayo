
import { Center, useGLTF } from "@react-three/drei";
import { useMemo } from "react";

import { useExplosion } from "../../hooks/useExplosion";
import InteractiveModel from "./InteractiveModel";
import CameraController from "./CameraController";

const MODEL_PATH = "/models/2002_nissan_silvia_s15_spec_r_aero.glb";

export default function Car() {
    const { scene } = useGLTF(MODEL_PATH);

    const model = useMemo(
        () => scene.clone(true),
        [scene]
    );

    useExplosion(model, 1.5);

    return (
        <Center top scale={25}>
            <InteractiveModel model={model} />
            <CameraController model={model} />
        </Center>
    );
}

useGLTF.preload(MODEL_PATH);
