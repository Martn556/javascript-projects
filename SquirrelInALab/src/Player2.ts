// import CanvasRenderer from "./helperAPIs/CanvasRenderer.js";
// import Sprite from "./helperAPIs/Sprite.js";

// export default class Player2 extends Sprite {
//     private speed: number;

//     private moveRight: boolean;

//     private moveLeft: boolean;

//     private maxX: number;

// public constructor(x: number, y: number, w: number, h: number, maxX: number, spriteImg: HTMLImageElement,
//     physics: boolean){
//     super(x, y, w, h, spriteImg, physics);
//     this.costumes.push(CanvasRenderer.loadNewImage("./assets/ball.png"));
//     this.posX = maxX / 2;
//     this.posY = y;
//     this.width = window.innerWidth;
//     this.height = h;
//     this.maxX = maxX;
//     this.spriteImg = CanvasRenderer.loadNewImage("./assets/alien-yellow.png");
//     this.physics = false;
//     this.moveLeft = false;
//     this.moveRight = false;
//     this.speed = 1;
//     this.costumeNum = 0;
// }

// /**
//  * if right arrow pressed
//  */
// public movingRight(): void{
//     this.moveRight = true;
// }

// /**
//  * if left arrow pressed
//  */
// public movingLeft(): void{
//     this.moveLeft = true;
// }


// /**
//  *  right left movements
//  * @param delta check the movement and moves character right or left
//  */
//     public override update(delta: number): void {
//    if(this.moveRight){
//     this.posX += this.speed * delta;
//     this.moveRight = false;
//    }

//    if(this.moveLeft){
//     this.posX -= this.speed * delta;
//     this.moveLeft = false;
//    }
// //    if (this.posX < 0) {
// //       this.posX = 0;
// //     }
// //     if (this.posX > this.maxX - this.getWidth()) {
// //       this.posX = this.maxX - this.getWidth();
// //     }

//   }
  
//   /**
//    * draws everything
//    * @param canvas screeb
//    */
//   public override render(canvas:HTMLCanvasElement): void{
//  CanvasRenderer.drawStretchImg(canvas, this.spriteImg, this.posX, this.posY, 300, 500);
//   }
// }

