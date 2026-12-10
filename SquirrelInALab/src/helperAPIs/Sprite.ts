import CanvasRenderer from "./CanvasRenderer.js";

export default abstract class Sprite {
    protected posX: number;

    protected posY: number;

    protected width: number;

    protected height: number;

    protected spriteImg: HTMLImageElement;

    protected costumes: HTMLImageElement[];

    protected costumeNum: number;

    /**
     * Default values for sprite
     */
    public constructor(imgSRC: string) {
        this.spriteImg = CanvasRenderer.loadNewImage(imgSRC);
        this.posX = 0;
        this.posY = 0;
        this.width = 0;
        this.height = 0;
        this.costumes = [];
        this.costumes.push(this.spriteImg);
        this.costumeNum = 0;
    }

    /**
     * Update logic everyframe
     * @param delta Delta time in between frames
     */
    public abstract update(delta: number): void;
    /**
     * shows the number of the costume
     * @param costumeNum is a number
     */
    public changeCostume(costumeNum: number): void {
        if (costumeNum > this.costumes.length) {
            throw new Error("costumeNum out of bounds");
        }
        this.costumeNum = costumeNum;
    }

    public getWidth(): number {
        return this.width;
    }

    public getHeight(): number {
        return this.height;
    }

    public setSpriteImg(image: HTMLImageElement): void {
        this.spriteImg = image;
        this.costumes.push(image);
    }

    public getPosY(): number {
        return this.posY;
    }

    public getPosX(): number {
        return this.posX;
    }

    /**
     * Renders the sprite image at its current position
     * @param canvas Canvas :p (HTMLCanvasElement)
     */
    public render(canvas: HTMLCanvasElement): void {
        CanvasRenderer.drawImage(canvas, this.costumes[this.costumeNum], this.posX, this.posY);
    }
}
