import Ball from "../sprites/Ball.js";
import Level from "./Level.js";

export default class Level1 extends Level {
    public constructor() {
        super();
        this.sprites.push(new Ball(30));
        console.log(this.sprites);
    }
}
