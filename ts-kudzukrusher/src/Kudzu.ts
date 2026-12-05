import CanvasRenderer from "./CanvasRenderer.js";
import ScoreItem from "./ScoreItem.js";

export default class Kudzu extends ScoreItem {
  private speedX: number;

  private speedY: number;

  public constructor(maxX: number, maxY: number) {
    super(maxX, maxY);
    this.speedX = (Math.random() * 2 - 1) / 10;
    this.speedY = (Math.random() * 2 - 1) / 10;
    this.image = CanvasRenderer.loadNewImage("./assets/kudzu.png");
  }

  /**
   * update
   * @param delta delta ^^
   */
  public override update(delta: number): void {
    this.posX += this.speedX * delta;
    this.posY += this.speedY * delta;
    if (this.posX <= 0 || this.posX >= this.maxX - this.getWidth()) {
      this.speedX = this.speedX * -1;
    }
    if (this.posY <= 0 || this.posY >= this.maxY - this.getHeight()) {
      this.speedY = this.speedY * -1;
    }
  }
}
