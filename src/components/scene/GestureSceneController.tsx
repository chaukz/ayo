import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { OrthographicCamera, PerspectiveCamera, Vector3 } from "three";
import type { GestureInteraction } from "../../types/gestureInteraction";
import { useSceneStore } from "../../store/useSceneStore";

interface GestureControls {
    target: Vector3;
    getAzimuthalAngle(): number;
    setAzimuthalAngle(angle: number): void;
    getPolarAngle(): number;
    setPolarAngle(angle: number): void;
    dollyIn(scale: number): void;
    dollyOut(scale: number): void;
    update(): void;
}

function freshInteraction(interaction: GestureInteraction | null) {
    return interaction && performance.now() - interaction.timestamp < 500
        ? interaction
        : null;
}

export default function GestureSceneController() {
    const controls = useThree((state) => state.controls) as unknown as GestureControls | undefined;
    const size = useThree((state) => state.size);
    const previous = useRef<{ mode: string; x: number; y: number } | null>(null);
    const previousZoom = useRef<number | null>(null);
    const explosionOrigin = useRef<number | null>(null);
    const explosionStart = useRef(0);
    const panOffset = useRef(new Vector3());
    const cameraUp = useRef(new Vector3());

    useEffect(() => () => useSceneStore.getState().setGestureInteraction(null), []);

    useFrame(({ camera }) => {
        const interaction = freshInteraction(useSceneStore.getState().gestureInteraction);
        const hands = interaction?.hands ?? [];
        const mode = interaction?.mode ?? "IDLE";
        const hand = hands[0];
        const point = hand?.pointer;

        if (!controls || !interaction || !hand) {
            previous.current = null;
            previousZoom.current = null;
            explosionOrigin.current = null;
            return;
        }

        if (mode === "ORBITING" || mode === "PANNING") {
            const prev = previous.current;
            if (prev?.mode === mode && point) {
                const dx = point.x - prev.x;
                const dy = point.y - prev.y;
                if (mode === "ORBITING") {
                    controls.setAzimuthalAngle(
                        controls.getAzimuthalAngle() - dx * Math.PI * 2
                    );
                    controls.setPolarAngle(
                        controls.getPolarAngle() - dy * Math.PI * 2
                    );
                } else if (size.height > 0) {
                    camera.updateWorldMatrix(true, false);
                    const worldPerPixel = camera instanceof PerspectiveCamera
                        ? 2 * camera.position.distanceTo(controls.target) *
                            Math.tan((camera.fov * Math.PI) / 360) /
                            size.height
                        : camera instanceof OrthographicCamera
                            ? (camera.top - camera.bottom) /
                                (camera.zoom * size.height)
                            : 0;

                    panOffset.current
                        .setFromMatrixColumn(camera.matrixWorld, 0)
                        .multiplyScalar(dx * size.width * worldPerPixel);
                    cameraUp.current.setFromMatrixColumn(camera.matrixWorld, 1);
                    panOffset.current.addScaledVector(
                        cameraUp.current,
                        dy * size.height * worldPerPixel
                    );

                    controls.target.add(panOffset.current);
                    camera.position.add(panOffset.current);
                }
                controls.update();
            }
            previous.current = point ? { mode, x: point.x, y: point.y } : null;
        } else {
            previous.current = null;
        }

        if (mode === "EXPLODING" && hands.length === 2) {
            const spread = Math.abs(hands[0].palmCenter.x - hands[1].palmCenter.x);
            if (explosionOrigin.current === null) {
                explosionOrigin.current = spread;
                explosionStart.current = useSceneStore.getState().explosionAmount;
            } else {
                useSceneStore.getState().setExplosionAmount(
                    explosionStart.current + (spread - explosionOrigin.current) * 2.5
                );
            }
        } else {
            explosionOrigin.current = null;
        }

        if (mode === "ZOOMING" && hands.length === 2) {
            const distance = Math.abs(hands[0].palmCenter.x - hands[1].palmCenter.x);
            const prev = previousZoom.current;
            if (prev !== null) {
                if (distance > prev) controls.dollyOut(1 + (distance - prev) * 3);
                else if (distance < prev) controls.dollyIn(1 + (prev - distance) * 3);
                controls.update();
            }
            previousZoom.current = distance;
        } else previousZoom.current = null;
    });

    return null;
}
