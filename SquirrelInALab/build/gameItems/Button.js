import Sprite from "../helperAPIs/Sprite.js";
export default class Button extends Sprite {
    isPressed;
    constructor(posX, posY) {
        super("./assets/Button.png");
        this.posX = posX;
        this.posY = posY;
        this.width = 60;
        this.height = 60;
        this.isPressed = false;
    }
    isTouching(player) {
        return player.getPosX() < this.posX + this.width &&
            player.getPosX() + player.getWidth() > this.posX &&
            player.getPosY() < this.posY + this.height &&
            player.getPosY() + player.getHeight() > this.posY;
    }
    press() {
        this.isPressed = true;
        this.changeCostume(1);
    }
    getIsPressed() {
        return this.isPressed;
    }
    update(delta) {
    }
}
//# sourceMappingURL=Button.js.map