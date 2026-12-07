import GameItem from "../canvasItems/GameItem.js";
import ScoreItem from "../canvasItems/ScoreItem.js";
import Level from "./Level.js";

export default class Level1 extends Level {
  protected override readonly LEVELNO: number = 1;

  public constructor(maxX: number, maxY: number) {
    super(maxX, maxY, 0);
    this.lanes.push(160);
    this.lanes.push(285);
    this.lanes.push(410);
  }

  /**
   * Chosses and returns a new game item from all the options
   * @returns GameItem
   */
  public override spawnNewItem(): GameItem {
    const rndLane: number = Math.floor(Math.random() * this.lanes.length);
    return new ScoreItem(this.lanes[rndLane]);
  }

  /**
   * Gives the next level object
   * @returns Level | null
   */
  public override nextLevel(): Level | null {
    return null;
  }
}
