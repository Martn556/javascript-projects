import Sprite from "../helperAPIs/Sprite.js";
import CanvasRenderer from "../helperAPIs/CanvasRenderer.js";

export default class Pulleys extends Sprite{
  private isPulled: boolean;
   
  public constructor(posX: number, posY: number){
    super("./assets/polley.png");
    this.posX = posX;
    this.posY = posY;
    this.width = 60;
    this.height = 60;
    this.isPulled = false;
  }

  /**
   * pull
   * @returns pulling 
   */
  public isTouched(player: Sprite): boolean{
     return player.getPosX() < this.posX + this.width &&
        player.getPosX() + player.getWidth() > this.posX &&
        player.getPosY() < this.posY + this.height &&
        player.getPosY() + player.getHeight() > this.posY;
  }

  /**
   * pull
   */
  public pull(): void{
    this.isPulled = true;
  }

  public getIsPulled(): boolean{
    return this.isPulled;
  }

  public override update(delta: number): void{
    // wont be updated
  }
}
