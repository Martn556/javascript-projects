import CanvasRenderer from "../helperAPIs/CanvasRenderer.js";
import Sprite from "../helperAPIs/Sprite.js";
export default class Ball extends Sprite {
    constructor() {
        super("./assets/ball");
        this.posX = 200;
        this.posY = 200;
        this.width = 20;
        this.height = 20;
        this.spriteImg = CanvasRenderer.loadNewImage("./assets/ball.png");
    }
    update() {
        console.log("ran");
    }
}
//# sourceMappingURL=Ball.js.map