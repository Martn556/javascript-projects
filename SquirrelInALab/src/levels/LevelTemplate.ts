import Block from "../gameItems/Block.js";
import Player from "../Player.js";
import Level from "./Level.js";

export default class LevelTemplate extends Level {
    protected override LEVELNO: number;

    public constructor() {
        super();
        this.LEVELNO = 99;
        this.player = new Player(0, 0, 300, 300);
        this.levelGeometry.push(new Block(300, 300, 300, 300));
        this.levelGeometry.push(new Block(0, 0, 300, 100));
    }
    

    /**
     * blah
     * @returns null
     */
    public override nextLevel(): Level | null {
        //do something
        this.LEVELNO = 0;
        return null;
    }
}
