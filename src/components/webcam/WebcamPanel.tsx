
import { useWebcam } from "../../hooks/useWebcam";
import { useHandTracking } from "../../hooks/useHandTracking";
import { useHandOverlay } from "../../hooks/useHandOverlay";
import "./WebcamPanel.css";
import { useHandTrackingInfo } from "../../hooks/useHandTrackingInfo";
import TrackingDiagnostics from "./TrackingDiagnostics";
import InteractionDiagnostics from "./InteractionDiagnostics";
import GestureDiagnostics from "./GestureDiagnostics";
import { useVirtualPointer } from "../../hooks/useVirtualPointer";

export default function WebcamPanel() {
    const {
        videoRef,
        isActive,
        isLoading,
        error,
        startWebcam,
        stopWebcam,
    } = useWebcam();

    const {
        resultRef,
        gesturesRef,
        interactionRef,
        inferenceTimeRef,
        isReady: trackingReady,
        error: trackingError,
    } = useHandTracking(videoRef, isActive);

    const canvasRef = useHandOverlay(
        videoRef,
        resultRef,
        isActive && trackingReady
    );

    const diagnostics = useHandTrackingInfo(
        resultRef,
        inferenceTimeRef,
        isActive && trackingReady
    );

    useVirtualPointer(
        interactionRef,
        isActive && trackingReady
    );


    return (
        <section className="webcam-panel">
            <header className="webcam-header">
                <h2>Webcam</h2>

                <span
                    className={`webcam-status ${
                        isActive ? "active" : ""
                    }`}
                >
                    {isActive ? "Live" : "Offline"}
                </span>
            </header>

            <div className="webcam-viewport">
                <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className="webcam-video"
                />

                <canvas
                    ref={canvasRef}
                    className="webcam-overlay"
                />

                {!isActive && (
                    <div className="webcam-placeholder">
                        <span>
                            {isLoading
                                ? "Connecting to camera..."
                                : "Camera is disabled"}
                        </span>
                    </div>
                )}
            </div>

            {error && (
                <p className="webcam-error">
                    {error}
                </p>
            )}

            {isActive && (
                <p className="tracking-status">
                    {trackingError
                        ? trackingError
                        : trackingReady
                            ? "Hand tracking active"
                            : "Initializing hand tracking..."}
                </p>
            )}

            {isActive && trackingReady && (
                <TrackingDiagnostics {...diagnostics} />
            )}

            {isActive && trackingReady && (
                <>
                    <GestureDiagnostics
                        gesturesRef={gesturesRef}
                    />

                    <InteractionDiagnostics
                        interactionRef={interactionRef}
                    />
                </>
            )}
            <div className="webcam-controls">
                <button
                    onClick={
                        isActive ? stopWebcam : startWebcam
                    }
                    disabled={isLoading}
                >
                    {isLoading
                        ? "Connecting..."
                        : isActive
                            ? "Stop Camera"
                            : "Start Camera"}
                </button>
            </div>
        </section>
    );
}
