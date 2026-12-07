import CanvasRenderer from "../CanvasRenderer.js";
import GameItem from "./GameItem.js";

export default class Key extends GameItem {
  protected override image: HTMLImageElement;

  protected override posX: number;

  protected override posY: number;

  protected override speed: number;

  protected override score: number;

  public constructor(posX: number) {
    super();
    this.image = CanvasRenderer.loadNewImage("./assets/key.png");
    this.posX = posX;
    this.posY = 0 - this.getHeight();
    this.speed = 0.3;
    this.score = 0;
  }
}
