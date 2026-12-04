import CanvasItem from "./CanvasItem.js";
import CanvasRenderer from "./CanvasRenderer.js";
import ScoreItem from "./ScoreItem.js";

export default class Player extends CanvasItem {
  private speed: number;

  private acceleration: number;

  private accelerateUp: boolean;

  private accelerateDown: boolean;

  private maxY: number;

  public constructor(maxX: number, maxY: number) {
    super();
    this.posX = 50;
    this.posY = 200;
    this.image = CanvasRenderer.loadNewImage("./assets/ship.png");
    this.speed = 0;
    this.acceleration = 0;
    this.accelerateUp = false;
    this.accelerateDown = false;
    this.maxY = maxY;
  }

  /**
   * sets acceleration up to true
   */
  public moveUp(): void {
    this.accelerateUp = true;
    this.acceleration -= 0.03;
  }

  /**
   * sets acceleration down to true
   */
  public moveDown(): void {
    this.accelerateDown = true;
    this.acceleration += 0.03;
  }

  /**
   * collision logic
   * @param item ScoreItem
   * @returns boolean
   */
  public isCollidingItem(item: ScoreItem): boolean {
    return item.getPosX() > this.posX + this.getWidth();
  }

  /**
   * update logic
   * @param delta delta
   */
  public override update(delta: number): void {
    if (this.accelerateUp) {
      this.posY += this.acceleration * delta;
    }
    if (this.accelerateDown) {
      this.posY += this.acceleration * delta;
    }
    if (this.posY <= 0 - this.getHeight() / 2) {
      this.posY = this.maxY - this.getHeight() / 2;
    } else if (this.posY >= this.maxY - this.getHeight() / 2) {
      this.posY = 0 - this.getHeight() / 2;
    }
  }
}
