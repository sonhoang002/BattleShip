export default class GameController {
  constructor(playerBoard, aiBoard) {
    this.playerBoard = playerBoard;
    this.aiBoard = aiBoard;
    this.currentTurn = "player";
  }

  playerAttack(x, y) {
    console.log(this.currentTurn);
    if (this.currentTurn !== "player") return [null, this.currentTurn];

    if (this.aiBoard.checkTitle([x, y])) return [null, this.currentTurn];

    const result = this.aiBoard.receiveAttack([x, y]);
    this.currentTurn = "ai";

    // console.log(this.aiBoard.gameStatus());
    if (this.aiBoard.gameStatus()) {
      this.currentTurn = "none";
    }
    console.log(this.currentTurn);
    return [result, this.currentTurn];
  }

  aiAttack() {
    if (this.currentTurn !== "ai") return [null];

    let [x, y] = this.getRandomMove();

    while (this.playerBoard.checkTitle([x, y])) {
      // Log for debugging (can be removed later)
      console.log("Cell already attacked, retrying...");
      [x, y] = this.getRandomMove();
    }
    const result = this.playerBoard.receiveAttack([x, y]);
    this.currentTurn = "player";

    if (this.playerBoard.gameStatus()) {
      this.currentTurn = "none";
    }
    return [result, x, y];
  }

  getRandomMove() {
    const x = Math.floor(Math.random() * 10);
    const y = Math.floor(Math.random() * 10);

    return [x, y];
  }

  startGame() {
    this.currentTurn = "player";
  }
}
