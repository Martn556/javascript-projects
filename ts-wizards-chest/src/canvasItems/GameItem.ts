import CanvasItem from "./CanvasItem.js";

export default abstract class GameItem extends CanvasItem {
  protected abstract speed: number;

  protected abstract score: number;

  public getScore(): number {
    return this.score;
  }

  /**
   * update
   * @param delta delta :p
   */
  public update(delta: number): void {
    this.posY += this.speed * delta;
  }
}
