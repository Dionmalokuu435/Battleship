const Player = require('../src/player');

test("creates a real player", () => {
  const player = new Player("real");

  expect(player.type).toBe("real");
});

test("creates a computer player",( () => {
  const player = new Player("computer");

  expect(player.type).toBe("computer");
}));

test("player has a gameboard", () => {
  const player = new Player();

  expect(player.gameboard).toBeDefined();
});