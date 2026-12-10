import CanvasRenderer from "../helperAPIs/CanvasRenderer.js";
import Sprite from "../helperAPIs/Sprite.js";
export default class Door extends Sprite {
    isOpen;
    constructor(posX, posY) {
        super("./assets/door2.png");
        this.costumes.push(CanvasRenderer.loadNewImage("./assets/opendoor.png"));
        this.posX = posX;
        this.posY = posY;
        this.width = 60;
        this.height = 80;
        this.isOpen = false;
    }
    open() {
        this.isOpen = true;
        this.changeCostume(1);
    }
    getIsOpen() {
        return this.isOpen;
    }
    isTouching(player) {
        return player.getPosX() < this.posX + this.width &&
            player.getPosX() + player.getWidth() > this.posX &&
            player.getPosY() < this.posY + this.height &&
            player.getPosY() + player.getHeight() > this.posY;
    }
    update(delta) {
    }
}
//# sourceMappingURL=Door.js.map