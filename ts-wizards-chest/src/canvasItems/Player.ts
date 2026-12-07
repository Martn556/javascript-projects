import CanvasRenderer from "../CanvasRenderer.js";
import CanvasItem from "./CanvasItem.js";
import GameItem from "./GameItem.js";

export default class Player extends CanvasItem {
  protected override image: HTMLImageElement;

  protected override posX: number;

  protected override posY: number;

  private imageClosed: HTMLImageElement;

  private imageOpen: HTMLImageElement;

  private chestOpen: boolean;

  public constructor(maxY: number) {
    super();
    this.image = CanvasRenderer.loadNewImage("./assets/chestOpen.png");
    this.posX = 285;
    this.posY = maxY * 70 / 100;
    this.imageClosed = CanvasRenderer.loadNewImage("./assets/chestClosed.png");
    this.imageOpen = CanvasRenderer.loadNewImage("./assets/chestOpen.png");
    this.chestOpen = false;
  }

  /**
   * Toggles open from true to false
   */
  public toggleOpen(): void {
    if (this.chestOpen) {
      this.chestOpen = false;
    } else {
      this.chestOpen = true;
    }
  }

  public getChestOpen(): boolean {
    return this.chestOpen;
  }

  /**
   * moves the player to the parameter given
   * @param newX number
   */
  public move(newX: number): void {
    this.posX = newX;
  }

  public isCollidingWithItem(item: GameItem): boolean {
    return item.getPosX() + item.getWidth() > this.posX &&
           item.getPosX() < this.posX + this.getWidth() &&
           item.getPosY() + item.getHeight() > this.posY &&
           item.getPosY() < this.posY + this.getHeight();
  }
}
