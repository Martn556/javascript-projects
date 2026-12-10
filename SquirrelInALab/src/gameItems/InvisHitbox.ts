import Sprite from "../helperAPIs/Sprite.js";
import CanvasRenderer from "../helperAPIs/CanvasRenderer.js";

export default class InvisHitbox extends Sprite {
     //private 
    
    public constructor(posX: number, posY: number, width: number, height: number) {
        super("");
        this.posX = posX;
        this.posY = posY;
        this.width = width;
        this.height = height;
    }
    
    /**
     * needed
     * @param delta delta :D
     */
    public override update(delta: number): void {
        // Blocks don't move
        // neither do invisible ones :p
    }

    /**
     * usless tbh
     * @param canvas canvas :o
     */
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
