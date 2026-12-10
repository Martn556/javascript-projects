import Sprite from "../helperClasses/Sprite.js";

export default class Ball extends Sprite {
    public constructor() {
        super("./assets/ball.png");
        this.posX = 200;
        this.posY = 200;
    }

    /**
     * update
     * @param delta delta :p
     */
    public override update(delta: number): void {
        this.posX += 0.01 * delta;
    }
}
