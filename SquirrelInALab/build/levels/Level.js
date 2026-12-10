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
            console.log(this.levelGeometry);
            for (let i = 0; i < this.levelGeometry.length; i++) {
                if (this.player.isColliding(this.levelGeometry[i])) {
                    this.player.shimmyRight(this.levelGeometry[i]);
                }
            }
        }
        if (keyListener.isKeyDown("ArrowRight")) {
            this.player.moveRight();
        }
    }
    update(delta) {
        this.player.update(delta);
        for (let i = 0; i < this.levelGeometry.length; i++) {
            this.levelGeometry[i].update(delta);
        }
        for (let i = 0; i < this.levelGeometry.length; i++) {
            if (this.player.isColliding(this.levelGeometry[i])) {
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