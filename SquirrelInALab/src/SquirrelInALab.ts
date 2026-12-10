import Game from "./helperAPIs/Game.js";
import CanvasRenderer from "./helperAPIs/CanvasRenderer.js";
import KeyListener from "./helperAPIs/KeyListener.js";
import Level from "./levels/Level.js";
import LevelTemplate from "./levels/LevelTemplate.js";
import Level2 from "./levels/Level2.js";



export default class SquirrelInALab extends Game {
    private canvas: HTMLCanvasElement;

    private keyListener: KeyListener;

    private currentLevel: Level;

    public constructor(canvas: HTMLCanvasElement) {
        super();
        this.canvas = canvas;
        this.canvas.height = window.innerHeight; // TODO: change the window size
        this.canvas.width = window.innerWidth;
        this.keyListener = new KeyListener();
        this.currentLevel = new Level2();
    }

    /**
     * Process all input. Called from the GameLoop.
     */
    public processInput(): void {
        this.currentLevel.processInput(this.keyListener);
    }

    /**
     * Update game state. Called from the GameLoop
     *
     * @param delta time in ms elapsed from the GameLoop
     * @returns true if the game should continue
     */
    public update(delta: number): boolean {
       this.currentLevel.update(delta);
       return true;
    }


    /**
     * Render all the elements in the screen.
     */
    public render(): void {
        // Clear the canvas
        CanvasRenderer.clearCanvas(this.canvas); //Dont remove this
        this.currentLevel.render(this.canvas);
    }
}
