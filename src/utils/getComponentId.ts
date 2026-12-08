
import type { Mesh } from "three";
import { findComponent } from "../data/componentDefinitions";

export function getComponentId(mesh: Mesh): string {
    const definition = findComponent(mesh.name);

    return definition?.id ?? mesh.uuid;
}

