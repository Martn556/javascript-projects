import CanvasRenderer from "./helperAPIs/CanvasRenderer.js";
import Sprite from "./helperAPIs/Sprite.js";
export default class Player extends Sprite {
    speed;
    velocityY;
    isJumping;
    gravity;
    movingRight;
    movingLeft;
    jumping;
    constructor(x, y, w, h) {
        super("./assets/squirrel.png");
        this.posX = x;
        this.posY = y;
        this.width = w;
        this.height = h;
        this.speed = 2;
        this.velocityY = 0;
        this.isJumping = false;
        this.gravity = 0.001;
        this.movingLeft = false;
        this.movingRight = false;
        this.jumping = false;
    }
    moveLeft() {
        this.movingLeft = true;
    }
    moveRight() {
        this.movingRight = true;
    }
    jump() {
        if (!this.jumping) {
            this.jumping = true;
        }
    }
    update(delta) {
        if (this.movingLeft) {
            this.posX -= this.speed * delta;
            this.movingLeft = false;
        }
        if (this.movingRight) {
            this.posX += this.speed * delta;
            this.movingRight = false;
        }
        if (this.posX + this.getWidth() > window.innerWidth) {
            this.posX = window.innerWidth - this.getWidth();
        }
        if (this.posX < 0) {
            this.posX = 0;
        }
        if (this.jumping && !this.isJumping) {
            this.velocityY = -0.5;
            this.isJumping = true;
            this.jumping = false;
        }
        if (this.isJumping) {
            this.posY += this.velocityY * delta;
            this.velocityY += this.gravity * delta;
        }
    }
    checkButtonCollision(buttonX) {
        return (!this.isJumping &&
            this.posX < buttonX + 60 &&
            this.posX + this.width > buttonX);
    }
    isCollidingWithSprite(sprite) {
        return sprite.getPosX() + sprite.getWidth() > this.posX &&
            sprite.getPosX() < this.posX + this.width &&
            sprite.getPosY() + sprite.getHeight() > this.posY &&
            sprite.getPosY() < this.posY + this.width;
    }
    shimmy(sprite) {
    }
    render(canvas) {
        CanvasRenderer.drawStretchImg(canvas, this.costumes[this.costumeNum], this.posX, this.posY, this.width, this.height);
    }
}
//# sourceMappingURL=Player.js.map