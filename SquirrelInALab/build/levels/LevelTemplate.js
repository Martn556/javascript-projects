import Block from "../gameItems/Block.js";
import Player from "../Player.js";
import Level from "./Level.js";
export default class LevelTemplate extends Level {
    LEVELNO;
    constructor() {
        super();
        this.LEVELNO = 99;
        this.player = new Player(0, 0, 300, 300);
        this.levelGeometry.push(new Block(300, 300, 300, 300));
        this.levelGeometry.push(new Block(0, 0, 300, 100));
    }
    nextLevel() {
        this.LEVELNO = 0;
        return null;
    }
}
//# sourceMappingURL=LevelTemplate.js.map