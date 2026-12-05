import CanvasRenderer from "./CanvasRenderer.js";
import ScoreItem from "./ScoreItem.js";

export default abstract class CanvasItem {
  protected image: HTMLImageElement;

  protected posX: number;

  protected posY: number;

  public constructor() {
    this.image = new Image();
    this.posX = 0;
    this.posY = 0;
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

  /**
   * Collision
   * @param item Canvas item
   * @returns Boolean
   */
  public isCollidingWithItem(item: ScoreItem): boolean {
    return item.getPosX() + item.getWidth() > this.posX &&
           item.getPosX() < this.posX + this.getWidth() &&
           item.getPosY() + item.getHeight() > this.posY &&
           item.getPosY() < this.posY + this.getHeight();
  }


  /**
   * renders the sprite image based on posX posY
   * @param canvas canvas :p
   */
  public render(canvas: HTMLCanvasElement): void {
    CanvasRenderer.drawImage(canvas, this.image, this.posX, this.posY);
  }
}
