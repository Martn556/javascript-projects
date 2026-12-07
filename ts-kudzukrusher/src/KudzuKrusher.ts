import Game from "./Game.js";

import CanvasRenderer from "./CanvasRenderer.js";
import MouseListener from "./MouseListener.js";
import ScoreItem from "./ScoreItem.js";
import Kudzu from "./Kudzu.js";
import Flower from "./Flower.js";
import Player from "./Player.js";
import ToggleButton from "./ToggleButton.js";

export default class KudzuKrusher extends Game {
  private canvas: HTMLCanvasElement;

  private mouseListener: MouseListener;

  private player: Player;

  private toggleButton: ToggleButton;

  private glideState: boolean;

  private scoreItems: ScoreItem[];

  private timeToNextItem: number;

  private currentScore: number;

  private flowersLost: number;

  public constructor(canvas: HTMLCanvasElement) {
    super();
    this.canvas = canvas;
    const maxX: number = window.innerWidth;
    const maxY: number = window.innerHeight;

    this.canvas.height = maxY;
    this.canvas.width = maxX;
    this.mouseListener = new MouseListener(this.canvas);
    this.player = new Player(maxX, maxY);
    this.toggleButton = new ToggleButton(maxX - 300, maxY - 300);
    this.glideState = false;
    this.scoreItems = [];
    for (let i: number = 0; i < 100; i++) {
      this.scoreItems.push(new Flower(maxX, maxY));
    }
    this.timeToNextItem = 5000;
    this.currentScore = 0;
    this.flowersLost = 0;
  }

  /**
   * Process all input. Called from the GameLoop.
   */
  public processInput(): void {
    if (this.mouseListener.isButtonDown(0)) {
      console.log("yes");
      console.log(this.mouseListener.getMousePosition().x);
    }
  }

  /**
   * Update game state. Called from the GameLoop
   *
   * @param delta time elapsed from the GameLoop
   * @returns true if the game should continue
   */
  public update(delta: number): boolean {
    this.timeToNextItem -= delta;
    if (this.timeToNextItem <= 0) {
      this.timeToNextItem = 500;
      if (Math.random() > 0.6) {
        this.scoreItems.push(new Kudzu(this.canvas.width, this.canvas.height));
      } else {
        this.scoreItems.push(new Flower(this.canvas.width, this.canvas.height));
      }
    }

    for (let i: number = 0; i < this.scoreItems.length; i++) {
      this.scoreItems[i].update(delta);
    }
    return true;
  }

  /**
   * Render all the elements in the screen. Called from GameLoop
   */
  public render(): void {
    CanvasRenderer.clearCanvas(this.canvas);
    for (let i: number = 0; i < this.scoreItems.length; i++) {
      this.scoreItems[i].render(this.canvas);
    }
  }
}
