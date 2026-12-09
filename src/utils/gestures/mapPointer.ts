
import type { Point2D } from "../../types/gestures";
import { clamp } from "./geometry";
import { POINTER_CONFIG } from "./pointerConfig";

export function mapPointer(
    pointer: Point2D
): Point2D {
    const {
        minX,
        maxX,
        minY,
        maxY,
    } = POINTER_CONFIG.bounds;

    return {
        x: clamp(
            (pointer.x - minX) / (maxX - minX),
            0,
            1
        ),

        y: clamp(
            (pointer.y - minY) / (maxY - minY),
            0,
            1
        ),
    };
}

export function pointerToNDC(
    pointer: Point2D
): Point2D {
    return {
        x: pointer.x * 2 - 1,
        y: 1 - pointer.y * 2,
    };
}

