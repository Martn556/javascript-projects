import Game from "./helperAPIs/Game.js";
import CanvasRenderer from "./helperAPIs/CanvasRenderer.js";
import KeyListener from "./helperAPIs/KeyListener.js";
import Level2 from "./levels/Level2.js";
export default class SquirrelInALab extends Game {
    canvas;
    keyListener;
    currentLevel;
    constructor(canvas) {
        super();
        this.canvas = canvas;
        this.canvas.height = window.innerHeight;
        this.canvas.width = window.innerWidth;
        this.keyListener = new KeyListener();
        this.currentLevel = new Level2();
    }
    processInput() {
        this.currentLevel.processInput(this.keyListener);
    }
    update(delta) {
        this.currentLevel.update(delta);
        return true;
    }
    render() {
        CanvasRenderer.clearCanvas(this.canvas);
        this.currentLevel.render(this.canvas);
    }
}
//# sourceMappingURL=SquirrelInALab.js.map