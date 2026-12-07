import CanvasRenderer from "../CanvasRenderer.js";
import GameItem from "./GameItem.js";

export default class ScoreItem extends GameItem {
  protected override image: HTMLImageElement;

  protected override posX: number;

  protected override posY: number;

  protected override speed: number;

  protected override score: number;

  public constructor(posX: number) {
    super();
    // const canvas: HTMLCanvasElement = document.getElementById("game") as HTMLCanvasElement;
    if (Math.random() > 0.8) {
      //skull
      const rndNumb: number = Math.random();
      this.image = CanvasRenderer.loadNewImage("./assets/skullBlue.png");
      this.score = -5;
      if (rndNumb > 0.6) {
        this.image = CanvasRenderer.loadNewImage("./assets/skullGreen.png");
        this.score = -50;
      }
      if (rndNumb > 0.8) {
        this.image = CanvasRenderer.loadNewImage("./assets/skullRed.png");
        this.score = -100;
      }
    } else {
      //diamond
      const rndNumb: number = Math.random();
      this.image = CanvasRenderer.loadNewImage("./assets/gemBlue.png");
      this.score = 5;
      if (rndNumb > 0.6) {
        this.image = CanvasRenderer.loadNewImage("./assets/gemGreen.png");
        this.score = 50;
      }
      if (rndNumb > 0.8) {
        this.image = CanvasRenderer.loadNewImage("./assets/gemRed.png");
        this.score = 100;
      }
    }

    this.posX = posX;
    this.posY = 0 - this.getHeight();
    this.speed = 0.2;
  }
}
