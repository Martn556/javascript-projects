import CanvasRenderer from "./CanvasRenderer.js";
import ScoreItem from "./ScoreItem.js";

export default class Flower extends ScoreItem {
  private timeToNextChange: number;

  private readonly stages: Record<number, { score: number; image: string }> = {
    [-1]: { score: -3, image: "./assets/flower_1.png" },
    [-3]: { score: -5, image: "./assets/flower_2.png" },
    [-5]: { score: -7, image: "./assets/flower_3.png" },
  };

  public constructor(maxX: number, maxY: number) {
    super(maxX, maxY);
    this.image = CanvasRenderer.loadNewImage("./assets/flower_0.png");
    this.score = -1;
    this.timeToNextChange = 10000 + (Math.random() * 5000);
  }

  /**
   * update
   * @param elapsed delta
   */
  public override update(elapsed: number): void {
    this.timeToNextChange -= elapsed;

    if (this.timeToNextChange <= 0) {
      this.timeToNextChange = 10000 + (Math.random() * 5000);

      const nextStage: { score: number; image: string; } = this.stages[this.score];

      if (nextStage) {
        this.score = nextStage.score;
        this.image = CanvasRenderer.loadNewImage(nextStage.image);
      }
    }
  }
}
