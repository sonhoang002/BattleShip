import Ship from "./ship";

export default class GameBoard {
  constructor() {
    this.board = Array.from({ length: 10 }, () =>
      Array.from({ length: 10 }, () => 0)
    );
    this.shipTotal = [];
    this.shipTile = Array.from({ length: 4 }, () => []);
    this.playerTurn = "player";
  }

  length() {
    return this.board.length;
  }

  place(coordinate, length, placementDirection) {
    const ship = new Ship(length);
    this.shipTotal.push(ship);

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

    const isHorizontal = placementDirection.includes("hori");
    const isPositive = placementDirection.includes("Posi");

    const step = isPositive ? 1 : -1;

    if (isHorizontal) {
      for (let i = coordinate[0]; i !== coorX + step; i += step) {
        this.board[i][coorY] = [1, this.shipTotal.indexOf(ship)];
        this.shipTile[ship.length - 2].push([i, coorY]);
      }
    } else {
      for (let j = coordinate[1]; j !== coorY + step; j += step) {
        this.board[coorX][j] = [1, this.shipTotal.indexOf(ship)];
        this.shipTile[ship.length - 2].push([coorX, j]);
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
    // console.log(this.board[coorX][coorY]);

    if (this.board[coorX][coorY] === 0) {
      return (this.board[coorX][coorY] = -1);
    } else if (this.board[coorX][coorY][0] === 1) {
      this.board[coorX][coorY][0] = 2;
      this.shipTotal[this.board[coorX][coorY][1]].hit();
    }

    // console.log(this.shipTotal[this.board[coorX][coorY][1]].length);

    return this.shipTotal[this.board[coorX][coorY][1]].isSunk()
      ? this.gameStatus()
      : this.shipTotal[this.board[coorX][coorY][1]].hitCount;
  }

  checkTitle(coordinate) {
    const [coorX, coorY] = coordinate;
    if (this.board[coorX][coorY] === -1 || this.board[coorX][coorY] === 2) {
      return true;
    }

    return false;
  }

  initialBoard() {
    const allCells = document.querySelectorAll(".cellsbot-gameboard");
    allCells.forEach((cell) => {
      cell.addEventListener("click", () => {
        if (this.playerTurn !== "player") return;
        const x = Number(cell.dataset.x);
        const y = Number(cell.dataset.y);

        if (this.checkTitle([x, y])) return;
        const result = this.receiveAttack([x, y]);

        if (result === -1) {
          cell.classList.add("miss");
        } else if (result === false || result === true) {
          this.destroyedShip([x, y]);
        } else if (result > 0) {
          cell.classList.add("hit");
        }
      });
    });
  }

  destroyedShip(coordinate) {
    const [x, y] = coordinate;
    const board = document.querySelector(".bot-gameboard");

    for (let i = 0; i < 4; i++) {
      if (
        this.shipTile[i].some(
          (inner) => inner.length === 2 && inner[0] === x && inner[1] === y
        )
      ) {
        this.shipTile[i].forEach((inner) => {
          const tile = Array.from(board.children).find(
            (div) =>
              Number(div.dataset.x) === inner[0] &&
              Number(div.dataset.y) === inner[1]
          );

          tile.classList.add("destroyed");
        });
      }
    }
  }

  gameStatus() {
    // If any ships isn't sunk, game go on
    for (let i = 0; i < this.shipTotal.length; i++) {
      if (!this.shipTotal[i].isSunk()) {
        return false;
      }
    }

    this.playerTurn = "none";
    return true;
  }
}
