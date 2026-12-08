
import { useSceneStore } from "../../store/useSceneStore";

export default function ComponentPanel() {
    const components = useSceneStore((state) => state.components);
    const selectedPart = useSceneStore((state) => state.selectedPart);
    const isolated = useSceneStore((state) => state.isolated);
    const toggleIsolation = useSceneStore((state) => state.toggleIsolation);
    const deselectPart = useSceneStore((state) => state.deselectPart);
    const focusComponent = useSceneStore(
        (state) => state.focusComponent
    );
    const resetCamera = useSceneStore(
        (state) => state.resetCamera
    );
    const component = components.find(
        (part) => part.id === selectedPart
    );

    if (!component) return null;

    return (
        <aside className="component-panel">
            <div className="panel-header">
                <span>COMPONENT INSPECTOR</span>
                <button
                    onClick={deselectPart}
                    aria-label="Close inspector"
                >
                    ×
                </button>
                <button
                    className="reset-camera-button"
                    onClick={resetCamera}
                >
                    Reset Camera
                </button>
            </div>

            <h2>{component.name}</h2>
            <p>{component.description}</p>

            <div className="component-stats">
                <div>
                    <span>Vertices</span>
                    <strong>
                        {component.vertexCount.toLocaleString()}
                    </strong>
                </div>

                <div>
                    <span>Triangles</span>
                    <strong>
                        {component.triangleCount.toLocaleString()}
                    </strong>
                </div>

                <div>
                    <span>Materials</span>
                    <strong>
                        {component.materialNames.length}
                    </strong>
                </div>
            </div>

            <div className="material-list">
                <h4>Materials</h4>

                {component.materialNames.map((name, index) => (
                    <span key={index}>{name}</span>
                ))}
            </div>
            <button
                className="focus-button"
                onClick={focusComponent}
            >
                Focus Component
            </button>
            <button
                className="isolate-button"
                onClick={toggleIsolation}
            >
                {isolated
                    ? "Show All Components"
                    : "Isolate Component"}
            </button>
        </aside>
    );
}
