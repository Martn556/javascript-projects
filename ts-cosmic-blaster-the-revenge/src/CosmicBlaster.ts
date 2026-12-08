import Game from "./Game.js";

import CanvasRenderer from "./CanvasRenderer.js";
import MouseListener from "./MouseListener.js";

export default class CosmicBlaster extends Game {
  private canvas: HTMLCanvasElement;

  private mouseListener: MouseListener;

  public constructor(canvas: HTMLCanvasElement) {
    super();
    this.canvas = canvas;
    this.canvas.height = window.innerHeight;
    this.canvas.width = window.innerWidth;
    this.mouseListener = new MouseListener(this.canvas, true);
    // this.canvas.style.cursor = "none";
  }


  /**
   * Process all input. Called from the GameLoop.
   */
  public processInput(): void {

  }

  /**
   * Update game state. Called from the GameLoop
   *
   * @param delta time elapsed from the GameLoop
   * @returns true if the game should continue
   */
  public update(delta: number): boolean {
    return true;
  }


  /**
   * Render all the elements in the screen. Called from GameLoop
   */
  public render(): void {
    CanvasRenderer.clearCanvas(this.canvas);
  }
}
