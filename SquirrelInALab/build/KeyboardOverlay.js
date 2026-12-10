export default class KeyboardOverlay {
    keyListener;
    constructor(keyListener) {
        this.keyListener = keyListener;
    }
    render(ctx) {
        this.drawKey(ctx, this.keyListener.isKeyDown("ArrowUp"), "↑", 46, 10);
        this.drawKey(ctx, this.keyListener.isKeyDown("ArrowLeft"), "←", 10, 10);
        this.drawKey(ctx, this.keyListener.isKeyDown("ArrowRight"), "→", 82, 10);
    }
    drawKey(ctx, active, label, x, y) {
        ctx.fillStyle = active ? "green" : "grey";
        ctx.fillRect(x, y, 34, 34);
        ctx.fillStyle = "black";
        ctx.font = "20px monospace";
        ctx.textAlign = "center";
        ctx.fillText(label, x + 17, y + 23);
    }
}
//# sourceMappingURL=KeyboardOverlay.js.map