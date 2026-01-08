import Ship from "./ship";

export default class GameBoard {
  constructor() {
    this.board = Array.from({ length: 10 }, () =>
      Array.from({ length: 10 }, () => 0)
    );
    this.shipTotal = [];
  }

  clear() {
    for (let i = 0; i < 10; i++) {
      for (let j = 0; j < 10; j++) {
        this.board[i][j] = 0;
        this.shipTotal = [];
      }
    }
  }

  place(coordinate, length, placementDirection) {
    let coorX = coordinate[0];
    let coorY = coordinate[1];

    if (placementDirection === "horiPosi") {
      coorX = coordinate[0] + length - 1;
    } else if (placementDirection === "horiNega") {
      coorX = coordinate[0] - length + 1;
    } else if (placementDirection === "vertiPosi") {
      coorY = coordinate[1] + length - 1;
    } else {
      coorY = coordinate[1] - length + 1;
    }

    if (
      !this.checkPlacementValidity(coorX, coorY) ||
      !this.checkExistShip(coordinate, coorX, coorY, placementDirection)
    ) {
      return false;
    }

    const ship = new Ship(length);
    this.shipTotal.push(ship);

    const isHorizontal = placementDirection.includes("hori");
    const isPositive = placementDirection.includes("Posi");

    const step = isPositive ? 1 : -1;

    if (isHorizontal) {
      for (let i = coordinate[0]; i !== coorX + step; i += step) {
        this.board[i][coorY] = [1, this.shipTotal.indexOf(ship)];
      }
    } else {
      for (let j = coordinate[1]; j !== coorY + step; j += step) {
        this.board[coorX][j] = [1, this.shipTotal.indexOf(ship)];
      }
    }

    return true;
  }

  checkPlacementValidity(coorX, coorY) {
    if (
      coorY >= this.board.length ||
      coorY < 0 ||
      coorX >= this.board.length ||
      coorX < 0
    ) {
      return false;
    }
    return true;
  }

  checkExistShip(coordinate, endX, endY, placementDirection) {
    const [startX, startY] = coordinate;

    const isHorizontal = placementDirection.includes("hori");
    const isPositive = placementDirection.includes("Posi");

    const step = isPositive ? 1 : -1;

    if (isHorizontal) {
      for (let x = startX; x !== endX + step; x += step) {
        if (this.board[x][endY][0] === 1) return false;
      }
    } else {
      for (let y = startY; y !== endY + step; y += step) {
        if (this.board[endX][y][0] === 1) return false;
      }
    }

    return true;
  }

  receiveAttack(coordinate) {
    const [coorX, coorY] = coordinate;

    console.log(this.board[coorX][coorY]);

    if (this.board[coorX][coorY] === 0) {
      return (this.board[coorX][coorY] = -1);
    } else if (this.board[coorX][coorY][0] === 1) {
      this.board[coorX][coorY][0] = 2;
      this.shipTotal[this.board[coorX][coorY][1]].hit();
    }

    return this.shipTotal[this.board[coorX][coorY][1]].isSunk()
      ? this.gameStatus()
      : this.shipTotal[this.board[coorX][coorY][1]].hitCount;
  }

  checkTitle(coordinate) {
    const [coorX, coorY] = coordinate;
    if (
      this.board[coorX][coorY] === -1 ||
      this.board[coorX][coorY] === 2 ||
      this.board[coorX][coorY][0] === 2
    ) {
      return true;
    }

    return false;
  }

  gameStatus() {
    // If any ships isn't sunk, game go on\
    for (let i = 0; i < this.shipTotal.length; i++) {
      if (!this.shipTotal[i].isSunk()) {
        return false;
      }
    }

    return true;
  }
}
