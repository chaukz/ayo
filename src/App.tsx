
import Scene from "./components/scene/Scene";
import SceneControls from "./components/ui/SceneControls";
import ComponentPanel from "./components/ui/ComponentPanel";
import WebcamPanel from "./components/webcam/WebcamPanel";

import "./App.css";
import VirtualPointer from "./components/gestures/VirtualPointer";

export default function App() {
    return (
        <main className="app-layout">
            <aside className="webcam-sidebar">
                <WebcamPanel />
            </aside>

            <div className="viewport">
                <Scene />
                <SceneControls />
                <ComponentPanel />
                <VirtualPointer />
            </div>
        </main>
    );
}

