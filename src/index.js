import Player from "../GameElements/Player";
import DOMcontroller from "../DOMelements/DOMcontroller";

import "../css/board.css";
import "../css/general.css";

const player = new Player("player");
const bot = new Player("bot");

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

setUpShip(player, [7, 9], 5, "horiNega");
setUpShip(player, [2, 3], 3, "horiPosi");
setUpShip(player, [3, 2], 4, "horiPosi");
setUpShip(player, [7, 6], 2, "horiPosi");

setUpShip(bot, [4, 5], 5, "vertiNega");
setUpShip(bot, [8, 5], 4, "vertiNega");
setUpShip(bot, [2, 7], 3, "horiPosi");
setUpShip(bot, [3, 4], 2, "vertiPosi");

// console.log(bot.gameBoard.receiveAttack([4, 1]));
// console.log(bot.gameBoard.receiveAttack([4, 2]));
// console.log(bot.gameBoard.receiveAttack([4, 1]));

bot.gameBoard.initialBoard();
