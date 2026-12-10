import Block from "../gameItems/Block.js";
import Player from "../Player.js";
import Level from "./Level.js";
import Level2 from "./Level2.js";
import Button from "../gameItems/Button.js";
import Door from "../gameItems/Door.js";
import Pulleys from "../gameItems/Pulleys.js";
export default class Level1 extends Level {
    LEVELNO = 2;
    button;
    door;
    pulley;
    constructor() {
        super();
        this.player = new Player(0, 0, 300, 300);
        this.levelGeometry.push(new Block(0, 700, 1400, 30));
        this.levelGeometry.push(new Block(window.innerWidth - 200, 380, 200, 320));
        this.door = new Door(1320, 250);
        this.gameItems.push(this.door);
        this.pulley = new Pulleys(500, 300);
        this.gameItems.push(this.pulley);
        this.button = new Button(1000, 640);
        this.gameItems.push(this.button);
    }
    update(delta) {
        super.update(delta);
        if (this.button.isTouching(this.player)) {
            this.button.press();
            this.door.open();
        }
    }
    nextLevel() {
        if (this.door.getIsOpen() && this.door.isTouching(this.player)) {
            return new Level2();
        }
        return null;
    }
    render(canvas) {
        super.render(canvas);
        for (let i = 0; i < this.gameItems.length; i++) {
            this.gameItems[i].render(canvas);
        }
    }
}
//# sourceMappingURL=Level1.js.map