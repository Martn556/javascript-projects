import CanvasRenderer from "./CanvasRenderer.js";
import ScoreItem from "./ScoreItem.js";

export default class Flower extends ScoreItem {
  private timeToNextChange: number;

  public constructor(maxX: number, maxY: number) {
    super(maxX, maxY);
    this.image = CanvasRenderer.loadNewImage("./assets/flower_0");
    this.timeToNextChange = 0;
  }

  public override update(elapsed: number): void {

  }
}
