import Block from "../gameItems/Block.js";
import Player from "../Player.js";
import Level from "./Level.js";
import Level2 from "./Level2.js";
import Button from "../gameItems/Button.js";
import Door from "../gameItems/Door.js";
import Pulleys from "../gameItems/Pulleys.js";

export default class Level1 extends Level {
    protected readonly LEVELNO: number = 2;

    private button: Button;

    private door: Door;

    private pulley: Pulleys;


    public constructor() {
        super();


        this.player = new Player(0, 0, 300, 300);

        // floor on the bottom
        this.levelGeometry.push(new Block(0, 700, 1400, 30));
        // wall on the right
        this.levelGeometry.push(new Block(window.innerWidth - 200, 380, 200, 320));

        // door on top of the wall
        this.door = new Door(1320, 250);
        this.gameItems.push(this.door);

        // pulley
        this.pulley = new Pulleys(500, 300);
        this.gameItems.push(this.pulley);
        
        //button
        this.button = new Button(1000, 640);
        this.gameItems.push(this.button);
    }

    /**
     * update
     */
    public override update(delta: number): void {
        super.update(delta);

        if (this.button.isTouching(this.player)) {
            this.button.press();
            this.door.open();
        }
    }

    /**
    * made to return new level
    * @returns new level
    */
    public override nextLevel(): Level | null {
        if (this.door.getIsOpen() && this.door.isTouching(this.player)) {
            return new Level2();
        }
        return null;
    }

        /**
         * render
         */
        public override render(canvas: HTMLCanvasElement): void {
        super.render(canvas);
        for (let i: number = 0; i < this.gameItems.length; i++) {
            this.gameItems[i].render(canvas);
        }
    }
}
