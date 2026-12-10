import Sprite from "../helperAPIs/Sprite.js";
import CanvasRenderer from "../helperAPIs/CanvasRenderer.js";
export default class InvisHitbox extends Sprite {
    constructor(posX, posY, width, height) {
        super("");
        this.posX = posX;
        this.posY = posY;
        this.width = width;
        this.height = height;
    }
    update(delta) {
    }
    render(canvas) {
        CanvasRenderer.drawStretchImg(canvas, this.spriteImg, this.posX, this.posY, this.width, this.height);
    }
}
//# sourceMappingURL=InvisHitbox.js.map