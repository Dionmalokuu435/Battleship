const Game = require("./game");
const { renderBoards } = require("./dom");

const game = new Game();
import "./style.css";

game.player1.gameboard.placeShip(2, 0, 0, "horizontal");
game.player1.gameboard.placeShip(3, 2, 2, "vertical");

game.player2.gameboard.placeShip(2, 1, 1, "horizontal");
game.player2.gameboard.placeShip(3, 4, 4, "vertical");

function setupEnemyBoardClick() {
  const enemyBoardContainer = document.getElementById("enemy-board");

  enemyBoardContainer.addEventListener("click", (e) => {
    const cell = e.target;

    if (!cell.classList.contains("cell")) return;
    if (game.currentPlayer !== game.player1) return;
    if (game.winner) return;

    const x = Number(cell.dataset.x);
    const y = Number(cell.dataset.y);

    const result = game.playTurn(x, y);
    renderBoards(game);

    if (result !== "already attacked" && !game.winner) {
      game.computerTurn();
      renderBoards(game);
    }

    if (game.winner) {
      const status = document.getElementById("status");
      status.textContent =
        game.winner === game.player1 ? "Ti fitove!" : "Kompjuteri fitoi!";
    }
  });
}

renderBoards(game);
setupEnemyBoardClick();