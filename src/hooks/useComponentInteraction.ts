
import { useEffect, useRef } from "react";
import { Mesh, MeshStandardMaterial } from "three";
import type { Object3D, Material } from "three";

import { useSceneStore } from "../store/useSceneStore";
import { componentMetadata } from "../data/componentMetadata";

export function useComponentInteraction(model: Object3D) {
    const meshes = useRef<Mesh[]>([]);

    const selectedPart = useSceneStore((state) => state.selectedPart);
    const hoveredPart = useSceneStore((state) => state.hoveredPart);
    const isolated = useSceneStore((state) => state.isolated);

    useEffect(() => {
        const originalMaterials = new Map<Mesh, Material | Material[]>();
        const clonedMaterials: Material[] = [];

        meshes.current = [];

        model.traverse((object) => {
            if (!(object instanceof Mesh)) return;

            originalMaterials.set(object, object.material);

            const cloneMaterial = (material: Material) => {
                const cloned = material.clone();
                clonedMaterials.push(cloned);
                return cloned;
            };

            object.material = Array.isArray(object.material)
                ? object.material.map(cloneMaterial)
                : cloneMaterial(object.material);

            meshes.current.push(object);
        });

        // Register component information
        useSceneStore.getState().setComponents(
            meshes.current.map((mesh) => {
                const geometry = mesh.geometry;

                const vertexCount =
                    geometry.attributes.position.count;

                const triangleCount = geometry.index
                    ? geometry.index.count / 3
                    : vertexCount / 3;

                const materials = Array.isArray(mesh.material)
                    ? mesh.material
                    : [mesh.material];

                return {
                    id: mesh.uuid,

                    name:
                        componentMetadata[mesh.name]?.name ||
                        mesh.name ||
                        "Unnamed component",

                    description:
                        componentMetadata[mesh.name]?.description ||
                        "Component of the loaded 3D model.",

                    vertexCount,
                    triangleCount,

                    materialNames: materials.map(
                        (material) =>
                            material.name || "Unnamed material"
                    ),
                };
            })
        );

        return () => {
            originalMaterials.forEach((material, mesh) => {
                mesh.material = material;
                mesh.visible = true;
            });

            clonedMaterials.forEach((material) => material.dispose());

            meshes.current = [];

            useSceneStore.getState().setComponents([]);
            useSceneStore.getState().deselectPart();
            useSceneStore.getState().setHoveredPart(null);
        };
    }, [model]);

    useEffect(() => {
        meshes.current.forEach((mesh) => {
            const isSelected = mesh.uuid === selectedPart;
            const isHovered = mesh.uuid === hoveredPart;

            mesh.visible = !isolated || isSelected;

            const materials = Array.isArray(mesh.material)
                ? mesh.material
                : [mesh.material];

            materials.forEach((material) => {
                if (!(material instanceof MeshStandardMaterial)) return;

                if (isSelected) {
                    material.emissive.set("#2563eb");
                    material.emissiveIntensity = 0.8;
                } else if (isHovered) {
                    material.emissive.set("#60a5fa");
                    material.emissiveIntensity = 0.35;
                } else {
                    material.emissive.set("#000000");
                    material.emissiveIntensity = 0;
                }
            });
        });
    }, [model, selectedPart, hoveredPart, isolated]);

    return meshes;
}
