function createBoard(board, isEnemy = false) {
  const boardElement = document.createElement("div");
  boardElement.classList.add("board");

  for (let x = 0; x < 10; x++) {
    for (let y = 0; y < 10; y++) {
      const cell = document.createElement("div");
      cell.classList.add("cell");
      cell.dataset.x = x;
      cell.dataset.y = y;

      const hasShip = board.ships.some((shipData) =>
        shipData.coordinates.some(([shipX, shipY]) => shipX === x && shipY === y)
      );

      const wasMissed = board.missedAttacks.some(
        ([missX, missY]) => missX === x && missY === y
      );

      const wasAttacked = board.attackedCoordinates.some(
        ([attackX, attackY]) => attackX === x && attackY === y
      );

      if (!isEnemy && hasShip) {
        cell.classList.add("ship");
      }

      if (wasMissed) {
        cell.classList.add("miss");
      }

      if (wasAttacked && hasShip) {
        cell.classList.add("hit");
      }

      boardElement.appendChild(cell);
    }
  }

  return boardElement;
}

function renderBoards(game) {
  const playerBoardContainer = document.getElementById("player-board");
  const enemyBoardContainer = document.getElementById("enemy-board");

  playerBoardContainer.innerHTML = "";
  enemyBoardContainer.innerHTML = "";

  playerBoardContainer.appendChild(createBoard(game.player1.gameboard));
  enemyBoardContainer.appendChild(createBoard(game.player2.gameboard, true));
}

module.exports = { renderBoards };