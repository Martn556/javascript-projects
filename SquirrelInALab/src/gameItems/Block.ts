import Sprite from "../helperAPIs/Sprite.js";
import CanvasRenderer from "../helperAPIs/CanvasRenderer.js";

export default class Block extends Sprite {
     //private 
    
    public constructor(posX: number, posY: number, width: number, height: number) {
        super("./assets/Blockimg.png");
        this.posX = posX;
        this.posY = posY;
        this.width = width;
        this.height = height;
    }
    
    public override update(delta: number): void {
        // Blocks don't move
    }

    public override render(canvas: HTMLCanvasElement): void {
    CanvasRenderer.drawStretchImg(
        canvas,
        this.spriteImg,
        this.posX,
        this.posY,
        this.width,
        this.height
    );
}
}
