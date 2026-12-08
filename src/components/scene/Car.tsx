
import { Center, useGLTF } from "@react-three/drei";
import { useMemo, useEffect } from "react";
import { groupComponents } from "../../utils/groupComponents";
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

	useEffect(() => {
    	const assemblies = groupComponents(model);

    	console.table(
        assemblies.map((assembly) => ({
            id: assembly.id,
            name: assembly.name,
            meshCount: assembly.meshes.length,
        }))
    	);

    	console.log("Total assemblies:", assemblies.length);
	}, [model]);
    	useExplosion(model, 1.5);

    	return (
        <Center top scale={25}>
            <InteractiveModel model={model} />
            <CameraController model={model} />
        </Center>
    );
}

useGLTF.preload(MODEL_PATH);
