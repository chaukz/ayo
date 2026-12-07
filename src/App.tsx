
import Scene from "./components/scene/Scene";
import SceneControls from "./components/ui/SceneControls";

import "./App.css";

export default function App() {
    return (
        <div className="viewport">
            <Scene />
            <SceneControls />
        </div>
    );
}

