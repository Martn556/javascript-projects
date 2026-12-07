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

  public processInput(keyListener: KeyListener): void {

  }

  public update(delta: number): void {

  }
}
