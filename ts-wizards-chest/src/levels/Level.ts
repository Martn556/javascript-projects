import GameItem from "../canvasItems/GameItem.js";
import Player from "../canvasItems/Player.js";
import KeyListener from "../KeyListener.js";

export default abstract class Level {
  protected player: Player;

  protected gameItems: GameItem[];

  protected currentLane: number;

  protected lanes: number[];

  protected timeToNextItem: number;

  protected score: number;

  protected maxX: number;

  protected maxY: number;

  protected abstract readonly LEVELNO: number;

  public constructor(maxX: number, maxY: number, startScore: number) {
    this.player = new Player(maxY);
    this.gameItems = [];
    this.currentLane = 1;
    this.lanes = [];
    this.timeToNextItem = Math.random() * (600 - 300) + 300;
    this.score = startScore;
    this.maxX = maxX;
    this.maxY = maxY;
  }

  // protected start
  protected startLevel(): void {

  }

  protected abstract spawnNewItem(): GameItem;

  protected shouldRemoveItemOnCollision(item: GameItem): boolean {
    return true;
  }

  public abstract nextLevel(): Level | null;

  /**
   * processes all the inputs for the player
   * @param keyListener keylistener :p
   */
  public processInput(keyListener: KeyListener): void {
    if (keyListener.keyPressed("ArrowRight")) {
      if (this.currentLane < this.lanes.length - 1) {
        this.currentLane += 1;
      }
      this.player.move(this.lanes[this.currentLane]);
    }
    if (keyListener.keyPressed("ArrowLeft")) {
      if (this.currentLane > 0) {
        this.currentLane -= 1;
      }
      this.player.move(this.lanes[this.currentLane]);
    }
  }

  /**
   * updates all the itmes of this level
   * @param delta delta :p
   */
  public update(delta: number): void {
    this.timeToNextItem -= delta;
    if (this.timeToNextItem <= 0) {
      this.timeToNextItem = Math.random() * (600 - 300) + 300;
      this.gameItems.push(this.spawnNewItem());
    }
    for (let i: number = 0; i < this.gameItems.length; i++) {
      this.gameItems[i].update(delta);
    }
  }

  /**
   * renders all the game items of this level
   * @param canvas canvas :p
   */
  public render(canvas: HTMLCanvasElement): void {
    for (let i: number = 0; i < this.gameItems.length; i++) {
      this.gameItems[i].render(canvas);
    }
    if (this.gameItems.length > 0) {
      while (this.gameItems[0].getPosY() > this.maxY) {
        this.gameItems.shift();
      }
    }
    this.player.render(canvas);
  }
}
