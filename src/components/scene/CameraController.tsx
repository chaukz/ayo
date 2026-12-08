
import { useEffect } from "react";
import { useBounds } from "@react-three/drei";
import { Box3, Mesh } from "three";
import type { Object3D } from "three";

import { useSceneStore } from "../../store/useSceneStore";
import { getComponentId } from "../../utils/getComponentId";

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

        model.updateWorldMatrix(true, true);

        if (cameraAction === "focus" && selectedPart) {
            const assemblyBounds = new Box3();

            model.traverse((object) => {
                if (!(object instanceof Mesh)) return;

                if (getComponentId(object) !== selectedPart) return;

                assemblyBounds.expandByObject(object);
            });

            if (!assemblyBounds.isEmpty()) {
                bounds.refresh(assemblyBounds).clip().fit();
            }
        }

        if (cameraAction === "reset") {
            bounds.refresh(model).clip().fit();
        }
    }, [cameraRequestId, bounds, model]);

    return null;
}

