export default class DOMcontroller {
  constructor() {
    this.div = document.querySelectorAll("#content-div");
  }

  renderEmptyBoard() {
    let count = 0;
    this.div.forEach((element) => {
      for (let i = 0; i < 10; i++) {
        for (let j = 0; j < 10; j++) {
          const newDiv = document.createElement("div");
          newDiv.dataset.x = j;
          newDiv.dataset.y = i;
          newDiv.dataset.status = 0;
          newDiv.classList.add("cells" + this.div[count].classList);
          element.append(newDiv);
        }
      }
      count++;
    });
  }

  placeShip(user, coordinate, length, placementDirection) {
    const board =
      user === "user"
        ? document.querySelector(".user-gameboard")
        : document.querySelector(".bot-gameboard");

    let [x, y] = coordinate;
    const isHorizontal = placementDirection.includes("hori");
    const isPositive = placementDirection.includes("Posi");

    const step = isPositive ? 1 : -1;

    for (let count = 0; count < length; count++) {
      const currX = isHorizontal ? x + count * step : x;
      const currY = isHorizontal ? y : y + count * step;

      const tile = Array.from(board.children).find(
        (div) =>
          Number(div.dataset.x) === currX && Number(div.dataset.y) === currY
      );

      if (tile) {
        tile.dataset.status = 1;
      } else {
        console.warn("Tile does not exist at", currX, currY);
      }
    }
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
}
