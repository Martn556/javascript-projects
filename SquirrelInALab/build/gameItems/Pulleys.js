import Sprite from "../helperAPIs/Sprite.js";
export default class Pulleys extends Sprite {
    isPulled;
    constructor(posX, posY) {
        super("./assets/polley.png");
        this.posX = posX;
        this.posY = posY;
        this.width = 60;
        this.height = 60;
        this.isPulled = false;
    }
    isTouched(player) {
        return player.getPosX() < this.posX + this.width &&
            player.getPosX() + player.getWidth() > this.posX &&
            player.getPosY() < this.posY + this.height &&
            player.getPosY() + player.getHeight() > this.posY;
    }
    pull() {
        this.isPulled = true;
    }
    getIsPulled() {
        return this.isPulled;
    }
    update(delta) {
    }
}
//# sourceMappingURL=Pulleys.js.map