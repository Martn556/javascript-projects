import Game from "./Game.js";

import CanvasRenderer from "./CanvasRenderer.js";
import KeyListener from "./KeyListener.js";
import Vector2 from "./Vector2.js";
import Player from "./Player.js";
import Pig from "./Pig.js";
import Wolf from "./Wolf.js";

export default class AllTheWay extends Game {
  private canvas: HTMLCanvasElement;

  private keyListener: KeyListener;

  private player: Player;

  private piggies: Pig[];

  private wolves: Wolf[];

  //private whistle: Whistle

  private piggiesHome: number;

  private piggiesBacon: number;

  private piggiesAlive: number;

  public constructor(canvas: HTMLCanvasElement) {
    super();
    this.canvas = canvas;
    this.canvas.height = window.innerHeight;
    this.canvas.width = window.innerWidth;
    const boardSize: Vector2 = new Vector2(this.canvas.width, this.canvas.height);
    this.keyListener = new KeyListener();

    this.player = new Player(boardSize);
    this.piggies = [];
    this.piggies.push(new Pig(boardSize));

    this.wolves = [];
    this.wolves.push(new Wolf(boardSize));
  }

  /**
   * Process all input. Called from the GameLoop.
   */
  public processInput(): void {
    if (this.keyListener.isKeyDown("ArrowLeft")) {
      this.player.move(new Vector2(-1, 0));
    }
    if (this.keyListener.isKeyDown("ArrowRight")) {
      this.player.move(new Vector2(1, 0));
    }
    if (this.keyListener.isKeyDown("ArrowUp")) {
      this.player.move(new Vector2(0, -1));
    }
    if (this.keyListener.isKeyDown("ArrowDown")) {
      this.player.move(new Vector2(0, 1));
    }
  }

  /**
   * Update game state. Called from the GameLoop
   *
   * @param delta time in ms elapsed from the GameLoop
   * @returns true if the game should continue
   */
  public update(delta: number): boolean {
    this.piggies[0].update(delta, this.player);
    this.player.update(delta);
    this.wolves[0].update(delta, this.player, this.piggies);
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
    this.piggies[0].render(this.canvas);
    this.wolves[0].render(this.canvas);
    this.player.render(this.canvas);
  }
}
