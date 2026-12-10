import CanvasRenderer from "../helperAPIs/CanvasRenderer.js";
import Sprite from "../helperAPIs/Sprite.js";

export default class Door extends Sprite{
    private isOpen: boolean;

    public constructor(posX: number, posY: number){
        super("./assets/door2.png");
        this.costumes.push(CanvasRenderer.loadNewImage("./assets/opendoor.png"));
        this.posX = posX;
        this.posY = posY;
        this.width = 60;
        this.height = 80;
        this.isOpen = false;
    }

    /**
     * door opening checks 
     */
    public open(): void{
        this.isOpen = true;
        this.changeCostume(1);
    }

    public getIsOpen(): boolean{
        return this.isOpen;
    }

     /**
      * door touch
      * @returns door
      */
     public isTouching(player: Sprite): boolean{
        return player.getPosX() < this.posX + this.width &&
        player.getPosX() + player.getWidth() > this.posX &&
        player.getPosY() < this.posY + this.height &&
        player.getPosY() + player.getHeight() > this.posY;
       }

    /**
     * update
     */
    // eslint-disable-next-line class-methods-use-this
    public override update(delta: number): void{
        // nothing to override
    }
}
