import GameBoard from "./GameElements/GameBoard";

// test("Gameboard Init", () => {
//   const gameBoard = new GameBoard();
//   expect(gameBoard.length()).toBe(10);
// });

// test("Place Ship Valid", () => {
//   const gameBoard = new GameBoard();
//   expect(gameBoard.place([4, 5], 2, "horiPosi")).toBe(true);
//   expect(gameBoard.place([2, 9], 2, "horiNega")).toBe(true);
//   expect(gameBoard.place([7, 7], 2, "vertiPosi")).toBe(true);
//   expect(gameBoard.place([4, 2], 2, "vertiNega")).toBe(true);
// });

// test("Received Attack Hit Count", () => {
//   const gameBoard = new GameBoard();
//   expect(gameBoard.place([4, 5], 2, "horiPosi")).toBe(true);
//   expect(gameBoard.receiveAttack([4, 5])).toBe(1);
//   expect(gameBoard.receiveAttack([5, 5])).toBe(true);
// });

test("Received Attack Status", () => {
  const gameBoard = new GameBoard();
  expect(gameBoard.place([7, 9], 5, "horiNega")).toBe(true);
  expect(gameBoard.place([4, 2], 2, "vertiPosi")).toBe(true);
  expect(gameBoard.receiveAttack([7, 9])).toBe(1);
  expect(gameBoard.receiveAttack([4, 9])).toBe(2);
  expect(gameBoard.receiveAttack([5, 9])).toBe(3);
  expect(gameBoard.receiveAttack([6, 9])).toBe(4);
  expect(gameBoard.receiveAttack([3, 9])).toBe(false);
  expect(gameBoard.receiveAttack([3, 3])).toBe(-1);
  expect(gameBoard.receiveAttack([4, 2])).toBe(1);
  expect(gameBoard.receiveAttack([4, 3])).toBe(true);
});

// test("Place Ship Invalid", () => {
//   const gameBoard = new GameBoard();
//   expect(gameBoard.place([6, 5], 5, "horiPosi")).toBe(false);
//   expect(gameBoard.place([4, 8], 3, "vertiPosi")).toBe(false);
//   expect(gameBoard.place([4, 1], 3, "vertiNega")).toBe(false);
// });

// test("Place Ship Invalid Collision", () => {
//   const gameBoard = new GameBoard();
//   expect(gameBoard.place([5, 5], 5, "horiPosi")).toBe(true);
//   expect(gameBoard.place([6, 5], 5, "horiNega")).toBe(false);
//   expect(gameBoard.place([5, 4], 2, "vertiPosi")).toBe(false);
//   expect(gameBoard.place([5, 6], 2, "vertiNega")).toBe(false);
//   expect(gameBoard.place([4, 4], 5, "vertiNega")).toBe(true);
// });
