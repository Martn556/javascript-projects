import CanvasRenderer from "./helperAPIs/CanvasRenderer.js";
import Sprite from "./helperAPIs/Sprite.js";

export default class Player extends Sprite {
    private speed: number;


    private velocityY: number;


    private isJumping: boolean;


    private gravity: number;


    private movingRight: boolean;


    private movingLeft: boolean;


    private jumping: boolean;

    public constructor(
        x: number,
        y: number,
        w: number,
        h: number,
    ) {
        super("./assets/squirrel.png");

        this.posX = x;
        this.posY = y;
        
        this.width = w;
        this.height = h;


        this.speed = 2;
        this.velocityY = 0;
        this.isJumping = false;
        this.gravity = 0.001;
        this.movingLeft = false;
        this.movingRight = false;
        this.jumping = false;
    }

    /**
     * go left
     */
    public moveLeft(): void {
        this.movingLeft = true;
    }

    /**
     * go right
     */
    public moveRight(): void {
        this.movingRight = true;
    }

    /**
     * wehhh jump
     */
    public jump(): void {
        if (!this.jumping) {
            this.jumping = true;
        }
    }

    /**
     * overridden update from sprite
     */
    public override update(delta: number): void {
        if (this.movingLeft) {
            this.posX -= this.speed * delta;
            this.movingLeft = false;
        }

        if (this.movingRight) {
            this.posX += this.speed * delta;
            this.movingRight = false;
        }

        if (this.posX + this.getWidth() > window.innerWidth) {
            this.posX = window.innerWidth - this.getWidth();
        }
        if (this.posX < 0) {
            this.posX = 0;
        }
        if (this.jumping && !this.isJumping) {
            this.velocityY = -0.5;
            this.isJumping = true;
            this.jumping = false;
        }

        if (this.isJumping) {
            this.posY += this.velocityY * delta;
            this.velocityY += this.gravity * delta;
        }
    }

    /**
     * im guessing this checks button collision?
     * @param buttonX buttonx
     * @returns boolean
     */
    public checkButtonCollision(buttonX: number): boolean {
        return (
            !this.isJumping &&
            this.posX < buttonX + 60 &&
            this.posX + this.width > buttonX
        );
    }

    /**
     * collision
     * @param sprite level
     * @returns boolean
     */
    public isCollidingWithSprite(sprite: Sprite): boolean {
            return sprite.getPosX() + sprite.getWidth() > this.posX &&
                   sprite.getPosX() < this.posX + this.width &&
                   sprite.getPosY() + sprite.getHeight() > this.posY &&
                   sprite.getPosY() < this.posY + this.width;
    }

    public shimmy(sprite: Sprite): void {
        // while (sprite.getPosX() + sprite.getWidth() > this.posX) {
        //     this.posX -= 1;
        // }
        // while (sprite.getPosX() < this.posX + this.width) {
        //     this.posX += 1;
        // }
    }

    public override render(canvas: HTMLCanvasElement): void {
    CanvasRenderer.drawStretchImg(canvas, this.costumes[this.costumeNum], this.posX, this.posY, this.width, this.height);
    }
}
