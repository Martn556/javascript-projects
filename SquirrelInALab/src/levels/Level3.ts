import CanvasRenderer from "../helperAPIs/CanvasRenderer.js";
import Block from "../gameItems/Block.js";
import Player from "../Player.js";
import Level from "./Level.js";

export default class Level3 extends Level {

  protected readonly LEVELNO: number = 3;

  private buttonImg: HTMLImageElement;

  private buttonPressed: boolean;

  public constructor() {
    super();
    this.player = new Player(0, 0, 300, 300);
    this.levelGeometry.push(new Block(300, 300, 500, 300));
    this.levelGeometry.push(new Block(0, 0, 300, 10));
    this.buttonImg = CanvasRenderer.loadNewImage("./assets/button.png");
    this.buttonPressed = false;
  }

  /**
    * made to return new level
    * @returns new level
    */
  public override nextLevel(): Level | null {
    return null;
  }
}
