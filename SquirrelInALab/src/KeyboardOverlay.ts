import KeyListener from "./helperAPIs/KeyListener.js";

export default class KeyboardOverlay {
    private keyListener: KeyListener;

    public constructor(keyListener: KeyListener) {
        this.keyListener = keyListener;
    }

    public render(ctx: CanvasRenderingContext2D): void {
        this.drawKey(ctx, this.keyListener.isKeyDown("ArrowUp"), "↑", 46, 10);
        this.drawKey(ctx, this.keyListener.isKeyDown("ArrowLeft"), "←", 10, 10);
        this.drawKey(ctx, this.keyListener.isKeyDown("ArrowRight"), "→", 82, 10);
    }

    private drawKey(ctx: CanvasRenderingContext2D, active: boolean, label: string, x: number, y: number): void {
        ctx.fillStyle = active ? "green" : "grey";
        ctx.fillRect(x, y, 34, 34);
        ctx.fillStyle = "black";
        ctx.font = "20px monospace";
        ctx.textAlign = "center";
        ctx.fillText(label, x + 17, y + 23);
    }
}