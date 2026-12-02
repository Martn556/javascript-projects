import CanvasItem from "./CanvasItem.js";

export default abstract class ScoreItem extends CanvasItem {
  protected shieldModifier: number;

  public constructor() {
    super();
    this.shieldModifier = 0;
  }
}
