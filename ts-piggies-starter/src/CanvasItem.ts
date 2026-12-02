import CanvasRenderer from "./CanvasRenderer.js";
import Vector2 from "./Vector2.js";

export default class CanvasItem {
  protected boardSize: Vector2;

  protected position: Vector2;

  protected image: HTMLImageElement;

  public constructor() {
    this.boardSize = new Vector2(0, 0);
    this.position = new Vector2(0, 0);
    this.image = new Image();
  }

  public getPosition(): Vector2 {
    return this.position;
  }

  /**
   * Render the canvasItem
   * @param canvas canvas :p
   */
  public render(canvas: HTMLCanvasElement): void {
    CanvasRenderer.drawImage(canvas, this.image, this.position.x, this.position.y);
  }
}
