import { useEffect, useState } from "react";
import type { RefObject } from "react";
import type { RecognizedHand } from "../../types/gestures";

interface Props {
    gesturesRef: RefObject<RecognizedHand[]>;
}

export default function GestureDiagnostics({
    gesturesRef,
}: Props) {
    const [hands, setHands] =
        useState<RecognizedHand[]>([]);

    useEffect(() => {
        const interval = window.setInterval(() => {
            setHands(gesturesRef.current);
        }, 100);

        return () => {
            window.clearInterval(interval);
        };
    }, [gesturesRef]);

    return (
        <div className="gesture-diagnostics">
            <h3>Gesture Recognition</h3>

            {hands.length === 0 && (
                <span className="gesture-empty">
                    No hands detected
                </span>
            )}

            {hands.map((hand, index) => (
                <div className="gesture-hand" key={index}>
                    <div className="diagnostic-row">
                        <span>{hand.handedness} hand</span>

                        <strong className="gesture-label">
                            {hand.gesture.replaceAll("_", " ")}
                        </strong>
                    </div>

                    <div className="diagnostic-row">
                        <span>Pinch distance</span>
                        <strong>
                            {hand.pinchDistance.toFixed(3)}
                        </strong>
                    </div>

                    <div className="finger-indicators">
                        {Object.entries(hand.fingers).map(
                            ([finger, extended]) => (
                                <span
                                    key={finger}
                                    className={`finger-indicator ${
                                        extended ? "extended" : ""
                                    }`}
                                >
                                    {finger}
                                </span>
                            )
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
}
