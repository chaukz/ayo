
import type {
    HandTrackingInfo,
} from "../../utils/handTracking/getHandTrackingInfo";

interface Props extends HandTrackingInfo {
    inferenceTime: number;
}

export default function TrackingDiagnostics({
    handCount,
    hands,
    inferenceTime,
}: Props) {
    return (
        <div className="tracking-diagnostics">
            <div className="diagnostic-row">
                <span>Detected hands</span>
                <strong>{handCount} / 2</strong>
            </div>

            <div className="diagnostic-row">
                <span>Inference time</span>
                <strong>
                    {inferenceTime.toFixed(1)} ms
                </strong>
            </div>

            {hands.map((hand) => (
                <div
                    className="diagnostic-hand"
                    key={hand.index}
                >
                    <div className="diagnostic-row">
                        <span>
                            {hand.handedness} hand
                        </span>

                        <strong>
                            {(hand.confidence * 100)
                                .toFixed(1)}%
                        </strong>
                    </div>

                    <div className="confidence-track">
                        <div
                            className="confidence-fill"
                            style={{
                                width:
                                    `${hand.confidence * 100}%`,
                            }}
                        />
                    </div>
                </div>
            ))}
        </div>
    );
}

