import CanvasRenderer from "../helperAPIs/CanvasRenderer.js";
import Block from "../gameItems/Block.js";
import Player from "../Player.js";
import Level from "./Level.js";
import Level3 from "./Level3.js";
export default class Level2 extends Level {
    LEVELNO = 2;
    buttonImg;
    constructor() {
        super();
        this.player = new Player(20, 550, 300, 300);
        this.levelGeometry.push(new Block(0, 800, 2000, 200));
        this.levelGeometry.push(new Block(1420, 650, 800, 500));
        this.buttonImg = CanvasRenderer.loadNewImage("./assets/button.png");
        console.log(this.levelGeometry);
    }
    nextLevel() {
        return new Level3();
    }
}
//# sourceMappingURL=Level2.js.map