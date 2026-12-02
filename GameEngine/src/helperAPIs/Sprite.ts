import CanvasRenderer from "./CanvasRenderer.js";

export default abstract class Sprite {
    // private canvas: HTMLCanvasElement;

    // private c: CanvasRenderingContext2D;

    protected posX: number;

    protected posY: number;

    protected width: number;

    protected height: number;

    protected spriteImg: HTMLImageElement;

    protected costumes: HTMLImageElement[];

    protected physics: boolean;

    /**
     * Sprite class
     * @param x Starting position X of your Sprite
     * @param y Starting position Y of your Sprite
     * @param w Width of your sprite
     * @param h Height of your sprite
     * @param spriteImg The path that the sprite will use to render its image !Everything starts from index example: "./assets/hitbox.png"
     * @param [physics=false] By default physics are set to false, set this to true if you want your object to be affected by gravity
     */
    public constructor(x: number, y: number, w: number, h: number, spriteImg: string, physics?: boolean) {
        this.posX = x;
        this.posY = y;
        this.width = w;
        this.height = h;
        this.spriteImg = CanvasRenderer.loadNewImage(spriteImg);
        this.costumes = [];
        this.costumes.push(this.spriteImg);
        if (physics == undefined) {
            this.physics = false;
        } else {
            this.physics = physics;
        }
    }

    /**
     * Update logic everyframe
     * @param delta Delta time in between frames
     */
    public abstract update(delta: number): void;

    /**
     * ? Override this method if you want special rendering
     * Renders the sprite image at its current position
     * 2 Options:
     * One use the CanvasRenderer.drawImage() method
     * Two use the CanvasRenderer.drawImageAndStrech() method
     * @param canvas Canvas :p (HTMLCanvasElement)
     */
    public render(canvas: HTMLCanvasElement): void {
        CanvasRenderer.drawImage(canvas, this.spriteImg, this.posX, this.posY);
    }
}
