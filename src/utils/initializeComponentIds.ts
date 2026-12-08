import { Box3, Mesh, Vector3 } from "three";
import type { Object3D } from "three";

import { componentDefinitions, findComponent } from "../data/componentDefinitions";

function getWheelPosition(center: Vector3): string {
    const axle = center.z >= 0 ? "front" : "rear";
    const side = center.x >= 0 ? "left" : "right";
    return `${axle}-${side}`;
}

function getSpatialComponentId(mesh: Mesh, center: Vector3): string | undefined {
    const position = getWheelPosition(center);
    const name = mesh.name;

    if (name.includes("Caliper")) return `${position}-brake-caliper`;
    if (name.includes("BrakeDisc")) return `${position}-brake-disc`;
    if (name.includes("Wheel1A_") || name.includes("WheelFL6_")) {
        return `${position}-wheel`;
    }
}

function isSpatialCandidate(mesh: Mesh): boolean {
    return mesh.name.includes("Caliper") ||
        mesh.name.includes("BrakeDisc") ||
        mesh.name.includes("Wheel1A_") ||
        mesh.name.includes("WheelFL6_");
}

export function initializeComponentIds(model: Object3D): void {
    model.updateMatrixWorld(true);
    const modelInverse = model.matrixWorld.clone().invert();
    const box = new Box3();
    const center = new Vector3();

    model.traverse((object) => {
        if (!(object instanceof Mesh)) return;

        const namedDefinition = findComponent(object.name);
        const spatialId = !namedDefinition && isSpatialCandidate(object)
            ? getSpatialComponentId(
                object,
                box.setFromObject(object).getCenter(center).applyMatrix4(modelInverse),
            )
            : undefined;
        const id = namedDefinition?.id ?? spatialId;
        if (id) object.userData.componentId = id;
    });
}

export function findComponentById(id: string) {
    return componentDefinitions.find((component) => component.id === id);
}
