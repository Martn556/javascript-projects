import MouseListener from "../helperClasses/MouseListener.js";
import Sprite from "../helperClasses/Sprite.js";

export default abstract class Level {
    protected gridX: number;

    protected gridY: number;

    protected mines: number;

    protected board: string[];

    public constructor(gridX: number, gridY: number, mines: number) {
        this.board = [];
        this.gridX = gridX;
        this.gridY = gridY;
        this.mines = mines;
        this.setUpList(this.board);
        console.log(this.board);
    }

    public processInput(mouseListener: MouseListener): void {

    }

    /**
     * updates the screen
     * @param delta delta :p
     */
    public update(delta: number): void {
        // for (let i: number = 0; i < this.board.length; i++) {
        //     this.board[i].update(delta);
        // }
    }

    /**
     * annoying
     * @param canvas canvas :p
     */
    public render(canvas: HTMLCanvasElement): void {
        // for (let i: number = 0; i < this.board.length; i++) {
        //     this.board[i].render(canvas);
        // }
    }


    private setUpList(arr: string[]): void {
        arr = [];
        for (let i: number = 0; i < this.gridX * this.gridY; i++) {
            arr.push("null");
        }
        for (let i: number = 0; i < this.mines; i++) {
            arr.shift();
            arr.push("mine");
        }
        // console.log(arr);
    }
}
