import CanvasItem from "./CanvasItem.js";
import CanvasRenderer from "./CanvasRenderer.js";
import Player from "./Player.js";
import Vector2 from "./Vector2.js";

export default class Pig extends CanvasItem {
  private direction: Vector2;

  private home: boolean;

  private dead: boolean;

  private roaming: boolean;

  public constructor(boardSize: Vector2) {
    super();
    this.direction = new Vector2(Math.random(), Math.random());
    this.boardSize = boardSize;
    this.image = CanvasRenderer.loadNewImage("./assets/pig.png");
    this.home = false;
    this.dead = false;
    this.roaming = true;
    this.position = new Vector2(Math.random() * boardSize.x, Math.random() * boardSize.y);
  }

  /**
   * asd
   * @returns asd
   */
  public isHome(): boolean {
    return this.home;
  }

  /**
   * asd
   * @returns asd
   */
  public isDead(): boolean {
    return this.dead;
  }

  /**
   * asd
   */
  public eaten(): void {
    this.dead = true;
  }


  /**
   * asjdjas
   * @param delta aksdjas
   */
  public update(delta: number, player: Player): void {
    // this.position.x += 0.05 * delta;
    // this.position.y += 0.05 * delta;
    this.position = this.position.add(this.direction.scale(0.05 * delta));
  }
}
