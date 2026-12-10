import CanvasRenderer from "./CanvasRenderer.js";
export default class Sprite {
    posX;
    posY;
    width;
    height;
    spriteImg;
    costumes;
    costumeNum;
    constructor(imgSRC) {
        this.spriteImg = CanvasRenderer.loadNewImage(imgSRC);
        this.posX = 0;
        this.posY = 0;
        this.width = 0;
        this.height = 0;
        this.costumes = [];
        this.costumes.push(this.spriteImg);
        this.costumeNum = 0;
    }
    changeCostume(costumeNum) {
        if (costumeNum > this.costumes.length) {
            throw new Error("costumeNum out of bounds");
        }
        this.costumeNum = costumeNum;
    }
    getWidth() {
        return this.width;
    }
    getHeight() {
        return this.height;
    }
    setSpriteImg(image) {
        this.spriteImg = image;
        this.costumes.push(image);
    }
    getPosY() {
        return this.posY;
    }
    getPosX() {
        return this.posY;
    }
    render(canvas) {
        CanvasRenderer.drawImage(canvas, this.costumes[this.costumeNum], this.posX, this.posY);
    }
}
//# sourceMappingURL=Sprite.js.map