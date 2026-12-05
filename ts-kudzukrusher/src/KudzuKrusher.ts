import Game from "./Game.js";

import CanvasRenderer from "./CanvasRenderer.js";
import MouseListener from "./MouseListener.js";
import ScoreItem from "./ScoreItem.js";
import Kudzu from "./Kudzu.js";

export default class KudzuKrusher extends Game {
  private canvas: HTMLCanvasElement;

  private mouseListener: MouseListener;

  private scoreItems: ScoreItem[];

  public constructor(canvas: HTMLCanvasElement) {
    super();
    this.canvas = canvas;
    const maxX: number = window.innerWidth;
    const maxY: number = window.innerHeight;

    this.canvas.height = maxY;
    this.canvas.width = maxX;
    this.mouseListener = new MouseListener(this.canvas);
    this.scoreItems = [];
    this.scoreItems.push(new Kudzu(maxX, maxY));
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
    this.scoreItems[0].update(delta);
    return true;
  }

  /**
   * Render all the elements in the screen. Called from GameLoop
   */
  public render(): void {
    CanvasRenderer.clearCanvas(this.canvas);
    this.scoreItems[0].render(this.canvas);
  }
}
