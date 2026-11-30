import Game from "./Game.js";

import CanvasRenderer from "./CanvasRenderer.js";
import KeyListener from "./KeyListener.js";
import Vector2 from "./Vector2.js";

export default class AllTheWay extends Game {
  private canvas: HTMLCanvasElement;

  private keyListener: KeyListener;

  public constructor(canvas: HTMLCanvasElement) {
    super();
    this.canvas = canvas;
    this.canvas.height = window.innerHeight;
    this.canvas.width = window.innerWidth;
    this.keyListener = new KeyListener();

    const boardSize: Vector2 = new Vector2(this.canvas.width, this.canvas.height);
  }

  /**
   * Process all input. Called from the GameLoop.
   */
  public processInput(): void {

  }

  /**
   * Update game state. Called from the GameLoop
   *
   * @param delta time in ms elapsed from the GameLoop
   * @returns true if the game should continue
   */
  public update(delta: number): boolean {

    return !this.isGameOver();
  }

  /**
   * Tests conditions whether game is over.
   *
   * @returns True if game is over
   */
  private isGameOver(): boolean {
    return false;
  }

  /**
   * Render all the elements in the screen.
   */
  public render(): void {
    // Clear the canvas
    CanvasRenderer.clearCanvas(this.canvas);
  }
}
