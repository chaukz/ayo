import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Mesh, Raycaster, Vector2 } from "three";
import type { Object3D, Intersection } from "three";

import { usePointerStore } from "../../store/usePointerStore";
import { useSceneStore } from "../../store/useSceneStore";
import { pointerToNDC } from "../../utils/gestures/mapPointer";
import { getComponentId } from "../../utils/getComponentId";

interface GestureRaycasterProps {
    model: Object3D;
}

function isVisible(object: Object3D): boolean {
    let current: Object3D | null = object;

    while (current) {
        if (!current.visible) return false;
        current = current.parent;
    }

    return true;
}

export default function GestureRaycaster({
    model,
}: GestureRaycasterProps) {
    const raycaster = useMemo(() => new Raycaster(), []);
    const ndc = useMemo(() => new Vector2(), []);

    const intersections = useRef<Intersection[]>([]);

    const meshes = useMemo(() => {
        const result: Mesh[] = [];

        model.traverse((object) => {
            if (object instanceof Mesh) {
                result.push(object);
            }
        });

        return result;
    }, [model]);

    const hoveredId = useRef<string | null>(null);
    const wasPinching = useRef(false);

    useEffect(() => {
        return () => {
            const store = useSceneStore.getState();

            if (
                hoveredId.current !== null &&
                store.gestureHoveredPart === hoveredId.current
            ) {
                store.setGestureHoveredPart(null);
            }

            hoveredId.current = null;
            wasPinching.current = false;
        };
    }, [model]);

    useFrame(({ camera }) => {
        const pointer = usePointerStore.getState();
        const scene = useSceneStore.getState();

        // Clear gesture-owned hover when inactive.
        if (!pointer.visible) {
            if (
                hoveredId.current !== null &&
                scene.gestureHoveredPart === hoveredId.current
            ) {
                scene.setGestureHoveredPart(null);
            }

            hoveredId.current = null;
            wasPinching.current = false;

            return;
        }

        // Select only once when a pinch begins.
        if (pointer.pinching) {
            if (
                !wasPinching.current &&
                hoveredId.current !== null
            ) {
                scene.selectPart(hoveredId.current);
            }

            wasPinching.current = true;

            return;
        }

        wasPinching.current = false;

        const position = pointerToNDC(
            pointer.position
        );

        ndc.set(position.x, position.y);

        // Ensure exploded mesh positions are current.
        model.updateWorldMatrix(true, true);
        camera.updateWorldMatrix(true, false);

        raycaster.setFromCamera(ndc, camera);

        intersections.current.length = 0;

        raycaster.intersectObjects(
            meshes,
            false,
            intersections.current
        );

        const hit = intersections.current.find(
            (intersection) =>
                intersection.object instanceof Mesh &&
                isVisible(intersection.object)
        );

        const componentId =
            hit && hit.object instanceof Mesh
                ? getComponentId(hit.object)
                : null;

        hoveredId.current = componentId;

        if (scene.gestureHoveredPart !== componentId) {
            scene.setGestureHoveredPart(componentId);
        }
    });

    return null;
}
