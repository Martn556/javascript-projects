import Game from "./Game.js";

import CanvasRenderer from "./CanvasRenderer.js";
import KeyListener from "./KeyListener.js";
import Player from "./Player.js";

export default class SpaceEscape extends Game {
  private canvas: HTMLCanvasElement;

  private player: Player;

  private keyListener: KeyListener;


  public constructor(canvas: HTMLCanvasElement) {
    super();
    this.canvas = canvas;
    this.canvas.height = window.innerHeight;
    this.canvas.width = window.innerWidth;
    this.player = new Player(canvas.width, canvas.height);
    this.keyListener = new KeyListener();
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
    this.player.update(delta);
    return true;
  }

  /**
   * Render all the elements in the screen. Called from GameLoop
   */
  public render(): void {
    CanvasRenderer.clearCanvas(this.canvas);
    this.player.render(this.canvas);
  }
}
