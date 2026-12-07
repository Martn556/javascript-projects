import GameItem from "../canvasItems/GameItem.js";
import ScoreItem from "../canvasItems/ScoreItem.js";
import Level from "./Level.js";

export default class Level1 extends Level {
  protected override readonly LEVELNO: number = 1;

  public constructor(maxX: number, maxY: number) {
    super(maxX, maxY, 0);
  }

  public override spawnNewItem(): GameItem {
    return new ScoreItem(210);
  }

  /**
   * Gives the next level object
   * @returns Level | null
   */
  public override nextLevel(): Level | null {
    return null;
  }
}
