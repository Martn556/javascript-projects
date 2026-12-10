import Ball from "../sprites/Ball.js";
import Level from "./Level.js";

export default class Level1 extends Level {
    public constructor() {
        super();
        this.sprites.push(new Ball());
        console.log(this.sprites);
        
    }
}
