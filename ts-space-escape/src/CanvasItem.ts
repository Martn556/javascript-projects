import CanvasRenderer from "./CanvasRenderer.js";

export default abstract class CanvasItem {
  protected image: HTMLImageElement;

  protected posX: number;

  protected posY: number;

  public constructor() {
    this.image = new Image();
    this.posX = 0;
    this.posY = 0;
  }

  /**
   * Renders the sprite on screen
   * @param canvas canvas :p
   */
  public render(canvas: HTMLCanvasElement): void {
    CanvasRenderer.drawImage(canvas, this.image, this.posX, this.posY);
  }

  public getPosX(): number {
    return this.posX;
  }

  public getPosY(): number {
    return this.posY;
  }

  public getWidth(): number {
    return this.image.width;
  }

  public getHeight(): number {
    return this.image.height;
  }

  public abstract update(delta: number): void;
}
