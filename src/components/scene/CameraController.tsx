
import { useEffect } from "react";
import { useBounds } from "@react-three/drei";
import { Mesh } from "three";
import type { Object3D } from "three";

import { useSceneStore } from "../../store/useSceneStore";

interface CameraControllerProps {
    model: Object3D;
}

export default function CameraController({
                                             model,
                                         }: CameraControllerProps) {
    const bounds = useBounds();

    const cameraRequestId = useSceneStore(
        (state) => state.cameraRequestId
    );

    useEffect(() => {
        if (cameraRequestId === 0) return;

        const { cameraAction, selectedPart } =
            useSceneStore.getState();

        if (cameraAction === "focus" && selectedPart) {
            const mesh = model.getObjectByProperty(
                "uuid",
                selectedPart
            );

            if (mesh instanceof Mesh) {
                mesh.updateWorldMatrix(true, true);

                bounds
                    .refresh(mesh)
                    .clip()
                    .fit();
            }
        }

        if (cameraAction === "reset") {
            model.updateWorldMatrix(true, true);

            bounds
                .refresh(model)
                .clip()
                .fit();
        }
    }, [cameraRequestId, bounds, model]);

    return null;
}
