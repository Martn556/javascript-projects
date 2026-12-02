import SpaceEscape from "./SpaceEscape.js";

const game: SpaceEscape = new SpaceEscape(document.getElementById("game") as HTMLCanvasElement);

window.addEventListener("load", () => {
  game.start();
});
