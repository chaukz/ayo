
import { useWebcam } from "../../hooks/useWebcam";
import "./WebcamPanel.css";

export default function WebcamPanel() {
    const {
        videoRef,
        isActive,
        isLoading,
        error,
        startWebcam,
        stopWebcam,
    } = useWebcam();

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

                <canvas className="webcam-overlay" />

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

