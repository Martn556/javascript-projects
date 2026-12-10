import Player from "../Player.js";
export default class Level {
    player;
    levelGeometry;
    gameItems;
    timer;
    constructor() {
        this.player = new Player(0, 0, 900, 200);
        this.levelGeometry = [];
        this.gameItems = [];
        this.timer = 0;
    }
    processInput(keyListener) {
        if (keyListener.isKeyDown("ArrowLeft")) {
            this.player.moveLeft();
        }
        if (keyListener.isKeyDown("ArrowRight")) {
            this.player.moveRight();
        }
        if (keyListener.keyPressed("ArrowUp")) {
            this.player.jump();
        }
    }
    update(delta) {
        this.player.update(delta);
        for (let i = 0; i < this.levelGeometry.length; i++) {
            this.levelGeometry[i].update(delta);
        }
        for (let i = 0; i < this.levelGeometry.length; i++) {
            if (this.player.isCollidingWithSprite(this.levelGeometry[i])) {
                console.log("ran");
            }
        }
    }
    render(canvas) {
        for (let i = 0; i < this.levelGeometry.length; i++) {
            this.levelGeometry[i].render(canvas);
        }
        this.player.render(canvas);
    }
}
//# sourceMappingURL=Level.js.map