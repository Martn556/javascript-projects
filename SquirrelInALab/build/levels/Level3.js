import CanvasRenderer from "../helperAPIs/CanvasRenderer.js";
import Block from "../gameItems/Block.js";
import Player from "../Player.js";
import Level from "./Level.js";
export default class Level3 extends Level {
    LEVELNO = 3;
    buttonImg;
    buttonPressed;
    constructor() {
        super();
        this.player = new Player(0, 0, 300, 300);
        this.levelGeometry.push(new Block(300, 300, 500, 300));
        this.levelGeometry.push(new Block(0, 0, 300, 10));
        this.buttonImg = CanvasRenderer.loadNewImage("./assets/button.png");
        this.buttonPressed = false;
    }
    nextLevel() {
        return null;
    }
}
//# sourceMappingURL=Level3.js.map