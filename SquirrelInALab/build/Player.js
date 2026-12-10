import CanvasRenderer from "./helperAPIs/CanvasRenderer.js";
import Sprite from "./helperAPIs/Sprite.js";
export default class Player extends Sprite {
    movingRight;
    movingLeft;
    onFloor;
    constructor(x, y, width, height) {
        super("./assets/squirrelph.png");
        this.posX = x;
        this.posY = y;
        this.width = width;
        this.height = height;
        this.movingRight = false;
        this.movingLeft = false;
        this.onFloor = false;
    }
    moveRight() {
        this.movingRight = true;
    }
    moveLeft() {
        this.movingLeft = true;
    }
    update(delta) {
        if (this.movingLeft) {
            this.posX -= 0.2 * delta;
        }
        if (this.movingRight) {
            this.posX += 0.2 * delta;
        }
        if (!this.onFloor) {
            this.posY += 0.1 * delta;
        }
        this.movingLeft = false;
        this.movingRight = false;
    }
    isColliding(sprite) {
        return sprite.getPosX() + sprite.getWidth() > this.posX &&
            sprite.getPosX() < this.posX + this.width &&
            sprite.getPosY() + sprite.getHeight() > this.posY &&
            sprite.getPosY() < this.posY + this.width;
    }
    shimmyRight(sprite) {
        while (this.posX < sprite.getPosX() + sprite.getWidth()) {
            this.posX += 1;
        }
        this.posX = Math.floor(this.posX);
        this.posY = Math.floor(this.posY);
        console.log(sprite);
        console.log(sprite.getWidth());
        console.log(sprite.getPosX());
    }
    grounded(sprite) {
        while (this.posX + this.height > sprite.getPosX()) {
            this.posY -= 1;
        }
    }
    floating() {
        this.onFloor = false;
    }
    render(canvas) {
        CanvasRenderer.drawStretchImg(canvas, this.costumes[this.costumeNum], this.posX, this.posY, this.width, this.height);
    }
}
//# sourceMappingURL=Player.js.map