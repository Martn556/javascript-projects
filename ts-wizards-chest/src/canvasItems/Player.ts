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
    this.posY = maxY;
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

  public move(newX: number): void {

  }

  public isCollidingWithItem(item: GameItem): boolean {
    return true;
  }
}
