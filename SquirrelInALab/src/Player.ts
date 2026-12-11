import CanvasRenderer from "./helperAPIs/CanvasRenderer.js";
import Sprite from "./helperAPIs/Sprite.js";

export default class Player extends Sprite {
    private movingRight: boolean;

    private movingLeft: boolean;

    private onFloor: boolean;

    public constructor(x: number, y: number, width: number, height: number) {
        super("./assets/squirrelph.png");
        this.posX = x;
        this.posY = y;
        this.width = width;
        this.height = height;
        this.movingRight = false;
        this.movingLeft = false;
        this.onFloor = false;
    }

    /**
     * sets moving right to true
     */
    public moveRight(): void {
        this.movingRight = true;
    }

    /**
     * sets moving left to true
     */
    public moveLeft(): void {
        this.movingLeft = true;
    }


    /**
     * update
     * @param delta delta :p
     */
    public override update(delta: number): void {
        if (this.movingLeft) {
            this.posX -= 0.2 * delta;
        }
        if (this.movingRight) {
            this.posX += 0.2 * delta;
        }
        if (!this.onFloor) {
            this.posY += 0.1 * delta;
        }
        this.movingLeft = false;
        this.movingRight = false;
    }

    /**
     * returns true if colliding with a sprite
     * @param sprite sprite :p
     * @returns boolean
     */
    public isColliding(sprite: Sprite): boolean {
        return sprite.getPosX() + sprite.getWidth() > this.posX &&
               sprite.getPosX() < this.posX + this.width &&
               sprite.getPosY() + sprite.getHeight() > this.posY &&
               sprite.getPosY() < this.posY + this.width;
    }


    /**
     * pushes the sprite away from whatever it is coliding with
     * @param sprite sprite :p
     */
    public shimmyRight(sprite: Sprite): void {
        while (this.posX < sprite.getPosX() + sprite.getWidth()) {
            this.posX += 1;
        }
        this.posX = Math.floor(this.posX);
    }

    /**
     * shimmy shimmia shimya shimiyo
     * @param sprite sprite :P
     */
    public shimmyLeft(sprite: Sprite): void {
        while (this.posX + this.width > sprite.getPosX()) {
            this.posX -= 1;
        }
        this.posX = Math.floor(this.posX);
    }


    public grounded(sprite: Sprite): void {
        // if (this.posY + this.height > sprite.getPosY() + 10) {
            // while (this.posY + this.height > sprite.getPosY()) {
            //     this.posY -= 1;
            // }
            // this.posY = Math.floor(this.posY);
        // }
    }

    /**
     * rendering
     * @param canvas canvas :p
     */
    public override render(canvas: HTMLCanvasElement): void {
        CanvasRenderer.drawStretchImg(canvas, this.costumes[this.costumeNum], this.posX, this.posY, this.width, this.height);
    }
}
