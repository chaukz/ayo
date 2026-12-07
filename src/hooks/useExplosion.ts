
import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Box3, Mesh, Vector3, MathUtils } from "three";
import type { Object3D } from "three";

import { useSceneStore } from "../store/useSceneStore";
import type { ExplodablePart } from "../types/scene";

export function useExplosion(
    model: Object3D,
    strength = 1.5
) {
    const parts = useRef<ExplodablePart[]>([]);
    const progress = useRef(0);

    useEffect(() => {
        model.updateWorldMatrix(true, true);

        const modelBounds = new Box3().setFromObject(model);
        const modelCenter = modelBounds.getCenter(new Vector3());
        const modelSize = modelBounds.getSize(new Vector3());

        const distance = modelSize.length() * strength;

        const meshes: Mesh[] = [];

        model.traverse((object) => {
            if (object instanceof Mesh) {
                meshes.push(object);
            }
        });

        parts.current = meshes.map((mesh, index) => {
            const center = new Box3()
                .setFromObject(mesh)
                .getCenter(new Vector3());

            const direction = center.clone().sub(modelCenter);

            // Fallback for components at the model centre.
            if (direction.lengthSq() < 0.000001) {
                const angle = (index / meshes.length) * Math.PI * 2;

                direction.set(
                    Math.cos(angle),
                    0.5,
                    Math.sin(angle)
                );
            }

            direction.normalize();

            const originalPosition = mesh.position.clone();

            const destination = mesh
                .getWorldPosition(new Vector3())
                .addScaledVector(direction, distance);

            const explodedPosition = mesh.parent
                ? mesh.parent.worldToLocal(destination)
                : destination;

            return {
                id: mesh.uuid,
                name: mesh.name,
                mesh,
                center,
                originalPosition,
                explodedPosition,
            };
        });

        progress.current = 0;

        return () => {
            parts.current.forEach((part) => {
                part.mesh.position.copy(part.originalPosition);
            });

            parts.current = [];
        };
    }, [model, strength]);

    useFrame((_, delta) => {
        const target = useSceneStore.getState().explosionAmount;

        progress.current = MathUtils.damp(
            progress.current,
            target,
            5,
            delta
        );

        // Snap to the destination when sufficiently close.
        if (Math.abs(progress.current - target) < 0.0001) {
            progress.current = target;
        }

        parts.current.forEach((part) => {
            part.mesh.position.lerpVectors(
                part.originalPosition,
                part.explodedPosition,
                progress.current
            );
        });
    });

    return parts;
}
