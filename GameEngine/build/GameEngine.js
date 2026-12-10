import CanvasRenderer from "./helperClasses/CanvasRenderer.js";
import Game from "./helperClasses/Game.js";
import KeyListener from "./helperClasses/KeyListener.js";
import Level1 from "./levels/Level1.js";
export default class GameEngine extends Game {
    canvas;
    keyListener;
    currentLevel;
    constructor(canvas) {
        super();
        this.canvas = canvas;
        this.canvas.height = window.innerHeight;
        this.canvas.width = window.innerWidth;
        this.keyListener = new KeyListener();
        this.currentLevel = new Level1();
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
//# sourceMappingURL=GameEngine.js.map