import CanvasRenderer from "../CanvasRenderer.js";
import GameItem from "./GameItem.js";

export default class Dynamite extends GameItem {
  protected override image: HTMLImageElement;

  protected override posX: number;

  protected override posY: number;

  protected override speed: number;

  protected override score: number;

  public constructor(posX: number) {
    super();
    this.image = CanvasRenderer.loadNewImage("./assets/dynamite.png");
    this.posX = posX;
    this.posY = 0 - this.getHeight();
    this.speed = 0.1;
    this.score = -100;
  }

  /**
   * updates
   * @param delta delta :p
   */
  public override update(delta: number): void {
    this.posY += delta * this.speed * 0.0005 / 100;
  }
}
