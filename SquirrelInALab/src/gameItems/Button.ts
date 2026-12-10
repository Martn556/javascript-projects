import Sprite from "../helperAPIs/Sprite.js";
import CanvasRenderer from "../helperAPIs/CanvasRenderer.js";

export default class Button extends Sprite{
    private isPressed: boolean;

   public constructor(posX: number, posY: number){
    super("./assets/Button.png");
    this.posX = posX;
    this.posY = posY;
    this.width = 60;
    this.height = 60;
    this.isPressed = false;
   }

   /**
    * button collision
    * @returns button
    */
   public isTouching(player: Sprite): boolean{
    return player.getPosX() < this.posX + this.width &&
    player.getPosX() + player.getWidth() > this.posX &&
    player.getPosY() < this.posY + this.height &&
    player.getPosY() + player.getHeight() > this.posY;
   }

   /**
    * checks
    */
   public press() : void{
    this.isPressed = true;
    this.changeCostume(1);
   }

   public getIsPressed(): boolean {
    return this.isPressed;
   }

   /**
    * update
    */
   // eslint-disable-next-line class-methods-use-this
   public override update(delta: number): void{
    // button wont move
   }
}
