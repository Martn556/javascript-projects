import CanvasRenderer from "./CanvasRenderer.js";
export default class Sprite {
    posX;
    posY;
    width;
    height;
    spriteImg;
    costumes;
    constructor(spriteImg) {
        this.posX = 0;
        this.posY = 0;
        this.width = 10;
        this.height = 10;
        this.spriteImg = CanvasRenderer.loadNewImage(spriteImg);
        this.costumes = [];
        this.costumes.push(this.spriteImg);
    }
    render(canvas) {
        CanvasRenderer.drawImage(canvas, this.spriteImg, this.posX, this.posY);
    }
}
//# sourceMappingURL=Sprite.js.map