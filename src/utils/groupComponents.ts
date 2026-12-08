
import { Mesh } from "three";
import type { Object3D } from "three";

import { findComponent } from "../data/componentDefinitions";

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

        const definition = findComponent(object.name);

        if (!definition) return;

        let assembly = assemblies.get(definition.id);

        if (!assembly) {
            assembly = {
                id: definition.id,
                name: definition.name,
                description: definition.description,
                meshes: [],
            };

            assemblies.set(definition.id, assembly);
        }

        assembly.meshes.push(object);
    });

    return Array.from(assemblies.values());
}

