import KeyListener from "../helperAPIs/KeyListener.js";
import Sprite from "../helperAPIs/Sprite.js";
import Player from "../Player.js";

export default abstract class Level {
    protected player: Player;

    protected levelGeometry: Sprite[];

    protected gameItems: Sprite[];

    protected timer: number;

    protected abstract readonly LEVELNO: number;

    public constructor() {
        this.player = new Player(0, 0, 900, 200);
        this.levelGeometry = [];
        this.gameItems = [];
        this.timer = 0;
    }

    public abstract nextLevel(): Level | null;

    /**
     * Processing of all the player inputs happens here 
     * @param keyListener keyListener !Object
     */
    public processInput(keyListener: KeyListener): void {
        if (keyListener.isKeyDown("ArrowLeft")) {
            this.player.moveLeft();
            for (let i: number = 0; i < this.levelGeometry.length; i++) {
                if (this.player.isColliding(this.levelGeometry[i])) {
                    this.player.shimmyRight(this.levelGeometry[i]);
                }
            }
        }
        if (keyListener.isKeyDown("ArrowRight")) {
            this.player.moveRight();
            for (let i: number = 0; i < this.levelGeometry.length; i++) {
                if (this.player.isColliding(this.levelGeometry[i])) {
                    this.player.shimmyLeft(this.levelGeometry[i]);
                }
            }
        }
        // if (keyListener.keyPressed("ArrowUp")) {
        //     this.player.jump();
        // }
    }

    /**
     * call update of everysprite in the level
     * @param delta delta :p 
     */
    public update(delta: number): void {
        this.player.update(delta);
        for (let i: number = 0; i < this.levelGeometry.length; i++) {
            this.levelGeometry[i].update(delta);
        }
        for (let i: number = 0; i < this.levelGeometry.length; i++) {
            if (this.player.isColliding(this.levelGeometry[i])) {
                this.player.grounded(this.levelGeometry[i]);
            }
        }
    }

    /**
     * render everything of the level
     * @param canvas canvas :p
     */
    public render(canvas: HTMLCanvasElement): void {
        for (let i: number = 0; i < this.levelGeometry.length; i++) {
            this.levelGeometry[i].render(canvas);
        }
        this.player.render(canvas);
    }
}
