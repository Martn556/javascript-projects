import CanvasItem from "./CanvasItem.js";
import CanvasRenderer from "./CanvasRenderer.js";
import ScoreItem from "./ScoreItem.js";

export default class Player extends CanvasItem {
  private speed: number;

  private acceleration: number;

  private accelerateUp: boolean;

  private accelerateDown: boolean;

  public constructor(maxX: number, maxY: number) {
    super();
    this.posX = 20;
    this.posY = 200;
    this.image = CanvasRenderer.loadNewImage("./assets/ship.png");
    this.speed = 0;
    this.acceleration = 0;
    this.accelerateUp = false;
    this.accelerateDown = false;
  }

  /**
   * sets acceleration up to true
   */
  public moveUp(): void {
    this.accelerateUp = true;
  }

  /**
   * sets acceleration down to true
   */
  public moveDown(): void {
    this.accelerateDown = true;
  }

  // /**
  //  * Collision
  //  * @param item ScoreItem
  //  */
  // public isCollidingItem(item: ScoreItem): boolean {
  //   return item.getPosX() >
  // }

  public override update(delta: number): void {

  }
}
