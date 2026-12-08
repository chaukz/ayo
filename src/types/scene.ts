import type { Mesh, Vector3 } from "three";

export interface ExplodablePart {
    id: string;
    name: string;
    mesh: Mesh;
    originalPosition: Vector3;
    explodedPosition: Vector3;
    center: Vector3;
}
export interface ComponentInfo {
    id: string;
    name: string;
    description: string;
    vertexCount: number;
    triangleCount: number;
    materialNames: string[];
}