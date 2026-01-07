import Ship from "./GameElements/ship";

test("hit() increments hitCount", () => {
  const ship = new Ship(3);
  ship.hit();
  expect(ship.hitCount).toBe(1);
});

test("hit() does not exceed ship length", () => {
  const ship = new Ship(2);
  ship.hit();
  ship.hit();
  ship.hit(); // extra
  expect(ship.hitCount).toBe(2);
});

test("ship is sunk when hitCount equals length", () => {
  const ship = new Ship(2);
  ship.hit();
  ship.hit();
  expect(ship.isSunk()).toBe(true);
});

test("ship is not sunk early", () => {
  const ship = new Ship(3);
  ship.hit();
  expect(ship.isSunk()).toBe(false);
});
