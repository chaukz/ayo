
import type {
    Point2D,
    Point3D,
} from "../../types/gestures";

export function distance2D(
    a: Point2D,
    b: Point2D
): number {
    return Math.hypot(
        a.x - b.x,
        a.y - b.y
    );
}

export function distance3D(
    a: Point3D,
    b: Point3D
): number {
    return Math.hypot(
        a.x - b.x,
        a.y - b.y,
        a.z - b.z
    );
}

export function midpoint(
    a: Point3D,
    b: Point3D
): Point3D {
    return {
        x: (a.x + b.x) / 2,
        y: (a.y + b.y) / 2,
        z: (a.z + b.z) / 2,
    };
}

export function angleBetween(
    a: Point3D,
    b: Point3D,
    c: Point3D
): number {
    const ab = {
        x: a.x - b.x,
        y: a.y - b.y,
        z: a.z - b.z,
    };

    const cb = {
        x: c.x - b.x,
        y: c.y - b.y,
        z: c.z - b.z,
    };

    const dot =
        ab.x * cb.x +
        ab.y * cb.y +
        ab.z * cb.z;

    const magnitude =
        Math.hypot(ab.x, ab.y, ab.z) *
        Math.hypot(cb.x, cb.y, cb.z);

    if (magnitude === 0) return 0;

    const cosine = Math.max(
        -1,
        Math.min(1, dot / magnitude)
    );

    return Math.acos(cosine) * (180 / Math.PI);
}

export function clamp(
    value: number,
    min: number,
    max: number
): number {
    return Math.max(min, Math.min(max, value));
}

export function lerp(
    start: number,
    end: number,
    amount: number
): number {
    return start + (end - start) * amount;
}

