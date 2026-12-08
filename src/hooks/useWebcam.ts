
import { useCallback, useEffect, useRef, useState } from "react";

export function useWebcam() {
    const videoRef = useRef<HTMLVideoElement>(null);
    const streamRef = useRef<MediaStream | null>(null);
    const requestId = useRef(0);

    const [isActive, setIsActive] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const stopWebcam = useCallback(() => {
        requestId.current++;

        streamRef.current?.getTracks().forEach((track) => {
            track.stop();
        });

        streamRef.current = null;

        if (videoRef.current) {
            videoRef.current.srcObject = null;
        }

        setIsActive(false);
        setIsLoading(false);
    }, []);

    const startWebcam = useCallback(async () => {
        stopWebcam();

        const currentRequest = requestId.current;

        setIsLoading(true);
        setError(null);

        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                video: {
                    width: { ideal: 1280 },
                    height: { ideal: 720 },
                    frameRate: { ideal: 30, max: 30 },
                    facingMode: "user",
                },
                audio: false,
            });

            if (currentRequest !== requestId.current) {
                stream.getTracks().forEach((track) => track.stop());
                return;
            }

            streamRef.current = stream;

            if (videoRef.current) {
                videoRef.current.srcObject = stream;
            }

            setIsActive(true);
        } catch (err) {
            if (currentRequest !== requestId.current) return;

            setError(
                err instanceof Error
                    ? err.message
                    : "Unable to access webcam."
            );

            setIsActive(false);
        } finally {
            if (currentRequest === requestId.current) {
                setIsLoading(false);
            }
        }
    }, [stopWebcam]);

    useEffect(() => {
        return () => {
            requestId.current++;

            streamRef.current?.getTracks().forEach((track) => {
                track.stop();
            });

            streamRef.current = null;
        };
    }, []);

    return {
        videoRef,
        isActive,
        isLoading,
        error,
        startWebcam,
        stopWebcam,
    };
}

