
import { Mesh } from "three";
import type { Object3D } from "three";

import { getComponentDefinition, getComponentId } from "./getComponentId";

export interface ComponentAssembly {
    id: string;
    name: string;
    description: string;
    meshes: Mesh[];
}

export function groupComponents(
    model: Object3D
): ComponentAssembly[] {
    const assemblies = new Map<string, ComponentAssembly>();

    model.traverse((object) => {
        if (!(object instanceof Mesh)) return;

        const definition = getComponentDefinition(object);

        if (!definition) return;

        const id = getComponentId(object);
        let assembly = assemblies.get(id);

        if (!assembly) {
            assembly = {
                id,
                name: definition.name,
                description: definition.description,
                meshes: [],
            };

            assemblies.set(id, assembly);
        }

        assembly.meshes.push(object);
    });

    return Array.from(assemblies.values());
}

