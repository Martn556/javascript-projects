import CanvasRenderer from "./CanvasRenderer.js";
import ScoreItem from "./ScoreItem.js";

export default class Meteor extends ScoreItem {
  private speed: number;

  public constructor(maxX: number) {
    super();
    const canvas: HTMLCanvasElement = document.getElementById("game") as HTMLCanvasElement;
    this.posX = canvas.width + this.getWidth();
    this.posY = Math.random() * (canvas.height - this.getHeight()) + this.getHeight();
    if (Math.random() > 0.9) {
      if (Math.random() > 0.5) {
        this.image = CanvasRenderer.loadNewImage("./assets/meteor_grey_big.png");
      } else {
        this.image = CanvasRenderer.loadNewImage("./assets/meteor_brown_big.png");
      }
      this.speed = 0.1;
      this.shieldModifier = 5;
    } else {
      if (Math.random() > 0.5) {
        this.image = CanvasRenderer.loadNewImage("./assets/meteor_brown_small.png");
      } else {
        this.image = CanvasRenderer.loadNewImage("./assets/meteor_grey_small.png");
      }
      this.speed = 0.5;
      this.shieldModifier = 1;
    }
    this.image = CanvasRenderer.loadNewImage("./assets/meteor_grey_small.png");
  }

  /**
   * asd
   * @param delta asd
   */
  public override update(delta: number): void {
    this.posX -= this.speed * delta;
    this.speed += 0.03;
  }
}
