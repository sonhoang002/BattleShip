import Player from "../GameElements/Player";
import DOMcontroller from "../DOMelements/DOMcontroller";
import GameController from "../GameElements/GameController";

import "../css/board.css";
import "../css/general.css";

const refreshButton = document.querySelector(".refresh-btn");

const player = new Player("player");
const bot = new Player("bot");

// TESTING
let gameController = new GameController(player.gameBoard, bot.gameBoard);

const controller = new DOMcontroller();
controller.renderEmptyBoard();

function setUpShip(user, coordinate, length, placementDirection) {
  user.gameBoard.place(coordinate, length, placementDirection);
  if (user === player) {
    controller.placeShip("user", coordinate, length, placementDirection);
  } else {
    controller.placeShip("bot", coordinate, length, placementDirection);
  }
}

function randomizeShip() {
  controller.renderEmptyBoard();
  player.gameBoard.clear();
  bot.gameBoard.clear();
  for (let i = 0; i < 4; i++) {
    shipPositionGeneration(player, i);
    shipPositionGeneration(bot, i);
  }

  // gameController = new GameController(player.gameBoard, bot.gameBoard);
  gameController.startGame();
  controller.initialBoard();
}

function shipPositionGeneration(user, length) {
  let posi = ["horiNega", "horiPosi", "vertiNega", "vertiPosi"];
  let x, y, number;
  let name = user === player ? "user" : "bot";
  do {
    x = Math.floor(Math.random() * 10);
    y = Math.floor(Math.random() * 10);
    number = Math.floor(Math.random() * 4);
  } while (!user.gameBoard.place([x, y], length + 2, posi[number]));

  controller.placeShip(name, [x, y], length + 2, posi[number]);
}

setUpShip(player, [7, 9], 5, "horiNega");
setUpShip(player, [2, 3], 3, "horiPosi");
setUpShip(player, [3, 2], 4, "horiPosi");
setUpShip(player, [7, 6], 2, "horiPosi");

setUpShip(bot, [4, 5], 5, "vertiNega");
setUpShip(bot, [8, 5], 4, "vertiNega");
setUpShip(bot, [2, 7], 3, "horiPosi");
setUpShip(bot, [3, 4], 2, "vertiPosi");

refreshButton.addEventListener("click", randomizeShip);

controller.initialBoard();

export default gameController;
