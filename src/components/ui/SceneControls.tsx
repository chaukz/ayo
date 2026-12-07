
import { useSceneStore } from "../../store/useSceneStore";

export default function SceneControls() {
    const amount = useSceneStore((state) => state.explosionAmount);
    const setAmount = useSceneStore((state) => state.setExplosionAmount);
    const explode = useSceneStore((state) => state.explode);
    const assemble = useSceneStore((state) => state.assemble);

    return (
        <div className="scene-controls">
            <div className="controls-header">
                <h3>Exploded View</h3>
                <span>{Math.round(amount * 100)}%</span>
            </div>

            <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={amount}
                onChange={(event) =>
                    setAmount(Number(event.target.value))
                }
            />

            <div className="control-buttons">
                <button onClick={assemble}>
                    Assemble
                </button>

                <button onClick={explode}>
                    Explode
                </button>
            </div>
        </div>
    );
}

