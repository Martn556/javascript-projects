import AllTheWay from "./AllTheWay.js";

const fruitDrop: AllTheWay = new AllTheWay(document.getElementById("game") as HTMLCanvasElement);

window.addEventListener("load", () => {
  fruitDrop.start();
});
