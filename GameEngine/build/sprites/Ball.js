import Sprite from "../helperClasses/Sprite.js";
export default class Ball extends Sprite {
    constructor() {
        super("./assets/ball.png");
        this.posX = 200;
        this.posY = 200;
    }
    update(delta) {
        this.posX += 0.01 * delta;
    }
}
//# sourceMappingURL=Ball.js.map