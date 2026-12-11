import CanvasRenderer from "./helperClasses/CanvasRenderer.js";
import Game from "./helperClasses/Game.js";
import MouseListener from "./helperClasses/MouseListener.js";
import Level from "./levels/Level.js";
import Level1 from "./levels/Level1.js";

export default class GameEngine extends Game {
    private canvas: HTMLCanvasElement;

    private mouseListener: MouseListener;
    
    private currentLevel: Level;

    public constructor(canvas: HTMLCanvasElement) {
        super();
        this.canvas = canvas;
        this.canvas.height = window.innerHeight; // TODO: change the window size
        this.canvas.width = window.innerWidth;
        this.mouseListener = new MouseListener(canvas, true);
        this.currentLevel = new Level1();
    }

    /**
     * Process all input. Called from the GameLoop.
     */
    public processInput(): void {
        this.currentLevel.processInput(this.mouseListener);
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
