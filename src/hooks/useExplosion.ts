
import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Box3, Vector3, MathUtils, Matrix4, Mesh } from "three";
import type { Object3D } from "three";

import { useSceneStore } from "../store/useSceneStore";
import type { ExplodablePart } from "../types/scene";

import { groupComponents } from "../utils/groupComponents";
import { explosionConfig } from "../data/explosionConfig";

export function useExplosion(
    model: Object3D,
    strength = 1
) {
    const parts = useRef<ExplodablePart[]>([]);
    const progress = useRef(0);

    useEffect(() => {
        model.updateWorldMatrix(true, true);

        const modelBounds = new Box3();

        const inverseModelMatrix = new Matrix4()
            .copy(model.matrixWorld)
            .invert();

        // Calculate bounds in model-local coordinates.
        model.traverse((object) => {
            if (!(object instanceof Mesh)) return;

            object.geometry.computeBoundingBox();

            if (!object.geometry.boundingBox) return;

            const localMatrix = new Matrix4()
                .multiplyMatrices(
                    inverseModelMatrix,
                    object.matrixWorld
                );

            const meshBounds = object.geometry.boundingBox
                .clone()
                .applyMatrix4(localMatrix);

            modelBounds.union(meshBounds);
        });

        const modelSize = modelBounds.getSize(new Vector3());

        const baseDistance = modelSize.z * 0.25 * strength;

        const assemblies = groupComponents(model);

        parts.current = [];

        assemblies.forEach((assembly) => {
            const config = explosionConfig[assembly.id];

            if (!config) {
                console.warn(
                    "Missing explosion config:",
                    assembly.id
                );
                return;
            }

            // Every mesh in this assembly shares this displacement.
            const displacement = new Vector3(
                ...config.direction
            )
                .normalize()
                .multiplyScalar(
                    baseDistance * config.distance
                );

            const worldOrigin = model.localToWorld(
                new Vector3()
            );

            const worldDisplacement = model
                .localToWorld(displacement.clone())
                .sub(worldOrigin);

            assembly.meshes.forEach((mesh) => {
                const originalPosition = mesh.position.clone();

                const destination = mesh
                    .getWorldPosition(new Vector3())
                    .add(worldDisplacement);

                const explodedPosition = mesh.parent
                    ? mesh.parent.worldToLocal(destination)
                    : destination;

                const center = new Box3()
                    .setFromObject(mesh)
                    .getCenter(new Vector3());

                parts.current.push({
                    id: mesh.uuid,
                    name: assembly.name,
                    mesh,
                    center,
                    originalPosition,
                    explodedPosition,
                });
            });
        });

        progress.current = 0;

        console.log(
            "Explosion assemblies:",
            assemblies.length
        );

        console.log(
            "Explosion meshes:",
            parts.current.length
        );

        return () => {
            parts.current.forEach((part) => {
                part.mesh.position.copy(
                    part.originalPosition
                );
            });

            parts.current = [];
        };
    }, [model, strength]);

    useFrame((_, delta) => {
        const target =
            useSceneStore.getState().explosionAmount;

        if (progress.current === target) return;

        progress.current = MathUtils.damp(
            progress.current,
            target,
            5,
            delta
        );

        if (
            Math.abs(progress.current - target) < 0.0001
        ) {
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

