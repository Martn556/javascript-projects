import CanvasRenderer from "../CanvasRenderer.js";

export default abstract class CanvasItem {
  protected abstract image: HTMLImageElement;

  protected abstract posX: number;

  protected abstract posY: number;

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

  /**
   * Renders the sprite
   * @param canvas canvas :p
   */
  public render(canvas: HTMLCanvasElement): void {
    CanvasRenderer.drawImage(canvas, this.image, this.posX, this.posY);
  }
}
