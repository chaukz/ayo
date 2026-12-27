
import { Mesh } from "three";
import type { Object3D } from "three";
import type { ThreeEvent } from "@react-three/fiber";

import { useComponentInteraction } from "../../hooks/useComponentInteraction";
import { useSceneStore } from "../../store/useSceneStore";
import { getComponentId } from "../../utils/getComponentId";
interface InteractiveModelProps {
    model: Object3D;
}

export default function InteractiveModel({
    model,
}: InteractiveModelProps) {
    useComponentInteraction(model);

    const selectPart = useSceneStore((state) => state.selectPart);
    const setHoveredPart = useSceneStore((state) => state.setMouseHoveredPart);

    function handlePointerOver(event: ThreeEvent<PointerEvent>) {
        if (!(event.object instanceof Mesh)) return;

        event.stopPropagation();

        setHoveredPart(getComponentId(event.object));
        document.body.style.cursor = "pointer";
    }

    function handlePointerOut(event: ThreeEvent<PointerEvent>) {
        event.stopPropagation();

        setHoveredPart(null);
        document.body.style.cursor = "default";
    }

    function handleClick(event: ThreeEvent<MouseEvent>) {
        if (!(event.object instanceof Mesh)) return;

        event.stopPropagation();

        selectPart(getComponentId(event.object));

        console.log("Selected component:", event.object.name);
        console.log("Component UUID:", event.object.uuid);
    }

    return (
        <primitive
            object={model}
            onPointerOver={handlePointerOver}
            onPointerOut={handlePointerOut}
            onClick={handleClick}
        />
    );
}

