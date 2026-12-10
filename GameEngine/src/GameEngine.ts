import Game from "./helperClasses/Game.js";
import CanvasRenderer from "./helperClasses/CanvasRenderer.js";
import KeyListener from "./helperClasses/KeyListener.js";
import Player from "./Player.js";

export default class GameEngine extends Game {
    private canvas: HTMLCanvasElement;

    private player: Player;

    private keyListener: KeyListener;

    public constructor(canvas: HTMLCanvasElement) {
        super();
        this.canvas = canvas;
        this.canvas.height = window.innerHeight; // TODO: change the window size
        this.canvas.width = window.innerWidth;
        this.keyListener = new KeyListener();
        this.player = new Player(0, 0, 0, 0, "./assets/hitbox.png");
    }

    /**
     * Process all input. Called from the GameLoop.
     */
    public processInput(): void {
        if (this.keyListener.isKeyDown("ArrowLeft")) {
            this.player.moveLeft();
        }
        if (this.keyListener.isKeyDown("ArrowRight")) {
            this.player.moveRight();
        }
    }

    /**
     * Update game state. Called from the GameLoop
     *
     * @param delta time in ms elapsed from the GameLoop
     * @returns true if the game should continue
     */
    public update(delta: number): boolean {
    // this.player.update(delta);
    return true;
}


    /**
     * Render all the elements in the screen.
     */
    public render(): void {
        // Clear the canvas
        CanvasRenderer.clearCanvas(this.canvas); //Dont remove this
        // this.player.render(this.canvas);
    }
}
