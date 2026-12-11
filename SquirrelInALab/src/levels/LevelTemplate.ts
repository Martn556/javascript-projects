import Block from "../gameItems/Block.js";
import InvisHitbox from "../gameItems/InvisHitbox.js";
import Player from "../Player.js";
import Level from "./Level.js";

export default class LevelTemplate extends Level {
    protected override LEVELNO: number;

    public constructor() {
        super();
        this.LEVELNO = 99;
        this.player = new Player(0, 0, 300, 300);
        this.levelGeometry.push(new Block(0, 600, 300, 300));
        // this.levelGeometry.push(new Block(100, 0, 300, 300));
        this.levelGeometry.push(new Block(100, 500, 300, 300));
        // this.levelGeometry.push(new InvisHitbox(0, 0, 10, 900));
        // this.levelGeometry.push(new InvisHitbox(0, window.innerHeight, window.innerWidth, 10));
        // this.levelGeometry.push(new Block(0, window.innerHeight, window.innerWidth, 10));
        // console.log(window.innerHeight);
        
        // this.levelGeometry.push(new Block(0, window.innerHeight, 300, 100));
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
