import KeyListener from "../helperClasses/KeyListener.js";
import Sprite from "../helperClasses/Sprite.js";

export default abstract class Level {
    protected sprites: Sprite[];

    public constructor() {
        this.sprites = [];
    }

    public processInput(keyListener: KeyListener): void {

    }

    /**
     * updates the screen
     * @param delta delta :p
     */
    public update(delta: number): void {
        for (let i: number = 0; i < this.sprites.length; i++) {
            this.sprites[i].update(delta);
        }
    }

    /**
     * annoying
     * @param canvas canvas :p
     */
    public render(canvas: HTMLCanvasElement): void {
        for (let i: number = 0; i < this.sprites.length; i++) {
            this.sprites[i].render(canvas);
        }
    }
}
