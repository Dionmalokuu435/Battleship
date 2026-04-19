const Gameboard = require("../src/gameboard");

test("places a horizontal ship on the board", () => {
  const board = new Gameboard();
  board.placeShip(3, 2, 3, "horizontal");

  expect(board.ships[0].coordinates).toEqual([
    [2, 3],
    [2, 4],
    [2, 5],
  ]);
});

test("places a vertical ship on the board", () => {
  const board = new Gameboard();
  board.placeShip(3, 2, 3, "vertical");

  expect(board.ships[0].coordinates).toEqual([
    [2, 3],
    [3, 3],
    [4, 3],
  ]);
});

test("receiveAttack hits a ship", () => {
  const board = new Gameboard();
  board.placeShip(2, 2, 3, "horizontal");

  const result = board.receiveAttack(2, 4);

  expect(result).toBe("hit");
  expect(board.ships[0].ship.hits).toBe(1);
});

test("receiveAttack records a missed attack", () => {
  const board = new Gameboard();
  board.placeShip(2, 2, 3, "horizontal");

  const result = board.receiveAttack(0, 0);

  expect(result).toBe("miss");
  expect(board.missedAttacks).toContainEqual([0, 0]);
});

test("does not allow attacking the same coordinate twice", () => {
  const board = new Gameboard();
  board.placeShip(2, 2, 3, "horizontal");

  board.receiveAttack(0, 0);
  const result = board.receiveAttack(0, 0);

  expect(result).toBe("already attacked");
});

test("reports when all ships are sunk", () => {
  const board = new Gameboard();
  board.placeShip(2, 2, 3, "horizontal");

  board.receiveAttack(2, 3);
  board.receiveAttack(2, 4);

  expect(board.allShipsSunk()).toBe(true);
});