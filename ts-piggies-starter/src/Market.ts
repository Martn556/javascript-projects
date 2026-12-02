import CanvasItem from "./CanvasItem.js";
import CanvasRenderer from "./CanvasRenderer.js";
import Vector2 from "./Vector2.js";

export default class Market extends CanvasItem {
  public constructor(boardSize: Vector2) {
    super();
    this.boardSize = boardSize;
    this.position = new Vector2(Math.random() * boardSize.x, Math.random() * boardSize.y);
    this.image = CanvasRenderer.loadNewImage("./assets/home.png");
  }
}
