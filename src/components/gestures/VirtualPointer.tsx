
import { useEffect, useRef } from "react";
import { usePointerStore } from "../../store/usePointerStore";

import "./VirtualPointer.css";

export default function VirtualPointer() {
    const pointerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function update() {
            const element = pointerRef.current;

            if (!element) return;

            const {
                position,
                visible,
                pinching,
            } = usePointerStore.getState();

            element.style.left =
                `${position.x * 100}%`;

            element.style.top =
                `${position.y * 100}%`;

            element.style.opacity =
                visible ? "1" : "0";

            element.classList.toggle(
                "pinching",
                pinching
            );
        }

        update();

        return usePointerStore.subscribe(update);
    }, []);

    return (
        <div
            ref={pointerRef}
            className="virtual-pointer"
            aria-hidden="true"
        >
            <div className="virtual-pointer-ring" />
            <div className="virtual-pointer-dot" />
        </div>
    );
}

