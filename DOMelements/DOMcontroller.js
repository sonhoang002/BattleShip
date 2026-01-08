import gameController from "../src";

export default class DOMcontroller {
  constructor() {
    this.div = document.querySelectorAll("#content-div");
    this.shipTile = Array.from({ length: 4 }, () => []);
    this.startBtn = document.querySelector(".start-btn");
  }

  renderEmptyBoard() {
    this.div.forEach((element) => {
      while (element.firstChild) {
        element.removeChild(element.firstChild);
      }
    });

    this.shipTile = Array.from({ length: 4 }, () => []);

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

      if (user !== "user") {
        this.shipTile[length - 2].push([currX, currY]);
      }

      if (tile) {
        tile.dataset.status = 1;
      } else {
        console.warn("Tile does not exist at", currX, currY);
      }
    }
  }

  initialBoard() {
    const allCells = document.querySelectorAll(".cellsbot-gameboard");
    let isProcessing = false;
    // this.startBtn.addEventListener("click", gameController.startGame());

    allCells.forEach((cell) => {
      cell.addEventListener("click", async () => {
        if (isProcessing) return; // ignore fast clicks
        isProcessing = true;

        const x = Number(cell.dataset.x);
        const y = Number(cell.dataset.y);
        const [result, turn] = gameController.playerAttack(x, y);

        if (result === -1) {
          cell.classList.add("miss");
        } else if (result === false || result === true) {
          this.destroyedShip([x, y], turn);
        } else if (result > 0) {
          cell.classList.add("hit");
        }

        await new Promise((resolve) => setTimeout(resolve, 400));
        const [aiResult, xAi, yAi] = gameController.aiAttack();
        this.updateAIBoard(aiResult, xAi, yAi);

        isProcessing = false; // re-enable clicks
      });
    });
  }

  updateAIBoard(result, xAi, yAi) {
    const allCells = document.querySelectorAll(".cellsuser-gameboard");

    allCells.forEach((cell) => {
      const x = Number(cell.dataset.x);
      const y = Number(cell.dataset.y);

      if (xAi === x && yAi === y) {
        if (result === -1) {
          cell.classList.add("miss");
        } else if (result === false || result === true) {
          this.destroyedShip([x, y], "ai");
        } else if (result > 0) {
          cell.classList.add("hit");
        }
      }
    });
  }

  destroyedShip(coordinate, turn) {
    const [x, y] = coordinate;
    const board =
      turn !== "player" // ? QUESTION COMEBACK LATER WHEN FINISH AI TURN LOGIC
        ? document.querySelector(".bot-gameboard")
        : document.querySelector(".user-gameboard");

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
