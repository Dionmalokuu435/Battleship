const Ship = require("./ship");

class Gameboard {
  constructor() {
    this.ships = [];
    this.missedAttacks = [];
    this.attackedCoordinates = [];
  }

  placeShip(length, x, y, direction = "horizontal") {
    const ship = new Ship(length);
    const coordinates = [];

    for (let i = 0; i < length; i++) {
      if (direction === "horizontal") {
        coordinates.push([x, y + i]);
      } else if (direction === "vertical") {
        coordinates.push([x + i, y]);
      }
    }

    this.ships.push({
      ship,
      coordinates,
    });
  }

  receiveAttack(x, y) {
    const alreadyAttacked = this.attackedCoordinates.some(
      (coordinate) => coordinate[0] === x && coordinate[1] === y
    );

    if (alreadyAttacked) {
      return "already attacked";
    }

    this.attackedCoordinates.push([x, y]);

    const targetShip = this.ships.find((shipData) =>
      shipData.coordinates.some(
        (coordinate) => coordinate[0] === x && coordinate[1] === y
      )
    );

    if (targetShip) {
      targetShip.ship.hit();
      return "hit";
    }

    this.missedAttacks.push([x, y]);
    return "miss";
  }

  allShipsSunk() {
    return this.ships.every((shipData) => shipData.ship.isSunk());
  }
}

module.exports = Gameboard;