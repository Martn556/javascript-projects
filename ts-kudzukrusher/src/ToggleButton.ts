import CanvasItem from "./CanvasItem.js";
import CanvasRenderer from "./CanvasRenderer.js";

export default class ToggleButton extends CanvasItem {
  private stateGliding: boolean;

  public constructor(posX: number, posY: number) {
    super();
    this.posX = posX;
    this.posY = posY;
    this.stateGliding = false;
  }

  public setState(state: boolean): void {
    this.stateGliding = state;
  }


  /**
   * render box
   * @param canvas canvas :p
   */
  public override render(canvas: HTMLCanvasElement): void {
    CanvasRenderer.drawRectangle(canvas, this.posX, this.posY, 100, 100,);
  }
}
