export default class Level {
    sprites;
    constructor() {
        this.sprites = [];
    }
    processInput(keyListener) {
    }
    update(delta) {
        for (let i = 0; i < this.sprites.length; i++) {
            this.sprites[i].update(delta);
        }
    }
    render(canvas) {
        for (let i = 0; i < this.sprites.length; i++) {
            this.sprites[i].render(canvas);
        }
    }
}
//# sourceMappingURL=Level.js.map