import Game from "./Game.js";

import CanvasRenderer from "./CanvasRenderer.js";
import KeyListener from "./KeyListener.js";
import Player from "./Player.js";
import ScoreItem from "./ScoreItem.js";
import Meteor from "./Meteor.js";

export default class SpaceEscape extends Game {
  private canvas: HTMLCanvasElement;

  private player: Player;

  private items: ScoreItem[];

  private keyListener: KeyListener;

  private shieldsLeft: number;

  private timeElapsed: number;

  private timeToNextItem: number;

  public constructor(canvas: HTMLCanvasElement) {
    super();
    this.canvas = canvas;
    this.canvas.height = window.innerHeight;
    this.canvas.width = window.innerWidth;
    this.player = new Player(canvas.width, canvas.height);
    this.items = [];
    this.keyListener = new KeyListener();
    this.shieldsLeft = 20;
    this.timeElapsed = 1500;
    this.timeToNextItem = 1500;
  }


  /**
   * Process all input. Called from the GameLoop.
   */
  public processInput(): void {
    if (this.keyListener.isKeyDown("ArrowDown")) {
      this.player.moveDown();
    }
    if (this.keyListener.isKeyDown("ArrowUp")) {
      this.player.moveUp();
    }
  }

  /**
   * Update game state. Called from the GameLoop
   *
   * @param delta time elapsed from the GameLoop
   * @returns true if the game should continue
   */
  public update(delta: number): boolean {
    this.player.update(delta);
    this.timeElapsed += delta;
    this.timeToNextItem -= delta;
    if (this.timeToNextItem <= 0) {
      this.items.push(new Meteor(this.canvas.width));
    }
    for (let i: number = 0; i < this.items.length; i++) {
      this.items[i].update(delta);
      if (this.items[i].getPosX() <= 0) {
        this.items.splice(i, 1);
        i -= 1;
      }
    }
    console.log(this.items);
    return true;
  }

  /**
   * Render all the elements in the screen. Called from GameLoop
   */
  public render(): void {
    CanvasRenderer.clearCanvas(this.canvas);
    this.player.render(this.canvas);
    CanvasRenderer.writeText(this.canvas, `Shields: ${this.shieldsLeft}`, 150, 70, "center", "sans-serif", 50);
    CanvasRenderer.writeText(this.canvas, `Time: ${Math.floor(this.timeElapsed / 1000)}`, 110, 130, "center", "sans-serif", 50);
    for (let i: number = 0; i < this.items.length; i++) {
      this.items[i].render(this.canvas);
    }
  }
}
