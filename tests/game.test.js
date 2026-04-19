test("computer plays only on its turn", () => {
  const game = new Game();

  const result = game.computerTurn();

  expect(result).toBe(null);
});

test("computer makes a valid random move", () => {
  const game = new Game();

  game.currentPlayer = game.player2;
  const result = game.computerTurn();

  expect(["hit", "miss"]).toContain(result);
  expect(game.currentPlayer).toBe(game.player1);
});

test("computer can win the game", () => {
  const game = new Game();

  game.player1.gameboard.placeShip(1, 0, 0, "horizontal");
  game.currentPlayer = game.player2;

  game.player1.gameboard.receiveAttack = jest.fn(() => "hit");
  game.player1.gameboard.allShipsSunk = jest.fn(() => true);

  const result = game.computerTurn();

  expect(result).toBe("winner");
  expect(game.winner).toBe(game.player2);
});