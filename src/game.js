const Player = require("./player");

class Game {
  constructor() {
    this.player1 = new Player("real");
    this.player2 = new Player("computer");
    this.currentPlayer = this.player1;
    this.winner = null;
    this.boardSize = 10;
  }

  switchTurn() {
    this.currentPlayer =
      this.currentPlayer === this.player1 ? this.player2 : this.player1;
  }

  getOpponent() {
    return this.currentPlayer === this.player1 ? this.player2 : this.player1;
  }

  playTurn(x, y) {
    if (this.winner) {
      return "game over";
    }

    const opponent = this.getOpponent();
    const result = opponent.gameboard.receiveAttack(x, y);

    if (opponent.gameboard.allShipsSunk()) {
      this.winner = this.currentPlayer;
      return "winner";
    }

    if (result !== "already attacked") {
      this.switchTurn();
    }

    return result;
  }

  computerTurn() {
    if (this.winner || this.currentPlayer !== this.player2) {
      return null;
    }

    let x;
    let y;
    let result;

    do {
      x = Math.floor(Math.random() * this.boardSize);
      y = Math.floor(Math.random() * this.boardSize);
      result = this.player1.gameboard.receiveAttack(x, y);
    } while (result === "already attacked");

    if (this.player1.gameboard.allShipsSunk()) {
      this.winner = this.player2;
      return "winner";
    }

    this.switchTurn();
    return result;
  }
}

module.exports = Game;