import CanvasItem from "./CanvasItem.js";
import CanvasRenderer from "./CanvasRenderer.js";
import Vector2 from "./Vector2.js";

export default class Player extends CanvasItem {
  private movingDirection: Vector2;

  public constructor(boardSize: Vector2) {
    super();
    this.movingDirection = new Vector2(0, 0);
    this.position = new Vector2(boardSize.x / 2 - 64, boardSize.y / 2 - 32);
    this.boardSize = boardSize;
    this.image = CanvasRenderer.loadNewImage("./assets/shepherd.png");
  }

  /**
   * asdjhasjk
   * @param direction asdkalsjd
   */
  public move(direction: Vector2): void {
    this.movingDirection = this.movingDirection.add(direction);
  }

  /**
   * asdasd
   * @param delta asdj
   */
  public update(delta: number): void {
    this.position = this.position.add(this.movingDirection.scale(0.5 * delta));
    this.movingDirection = new Vector2(0, 0);
  }
}
