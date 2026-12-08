
import type { Mesh } from "three";
import { findComponent } from "../data/componentDefinitions";
import { findComponentById } from "./initializeComponentIds";

export function getComponentId(mesh: Mesh): string {
    return mesh.userData.componentId ?? findComponent(mesh.name)?.id ?? mesh.uuid;
}

export function getComponentDefinition(mesh: Mesh) {
    return findComponentById(getComponentId(mesh)) ?? findComponent(mesh.name);
}

