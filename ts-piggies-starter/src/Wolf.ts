import CanvasItem from "./CanvasItem.js";
import CanvasRenderer from "./CanvasRenderer.js";
import Pig from "./Pig.js";
import Player from "./Player.js";
import Vector2 from "./Vector2.js";

export default class Wolf extends CanvasItem {
  public constructor(boardSize: Vector2) {
    super();
    this.boardSize = boardSize;
    this.position = new Vector2(400, 400);
    this.image = CanvasRenderer.loadNewImage("./assets/wolf.png");
  }

  /**
   * asd
   * @param delta asd
   * @param player asd
   * @param piggies asd
   */
  public update(delta: number, player: Player, piggies: Pig[]): void {
    // for (let i: number = 0; i < piggies.length; i++) {
    //   if (this.position)
    // }
    // const direction: Vector2;
    // console.log(this.position);

    this.position = this.position.add(new Vector2(3, 3));
  }
}
