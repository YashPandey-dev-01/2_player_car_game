const r = require("raylib");
const c = require("./config.js");
const road = require("./roads.js");
const obstacle = require("./obstacle.js")
const playersCar = require("./players.js");
const bg = require("./background.js");

const createElements = (bgTexture) => {
  const color = c.colorPalette;
  const boundaryWidth = c.roadStrips.boundaryStripsWidth;

  const road1 = road.createRoad(c.road1, color.road);
  const road2 = road.createRoad(c.road2, color.road);

  const roadStrips1 = road.createRoadStrips(c.roadStrips, road1, color.roadStrips, 15);
  const roadStrips2 = road.createRoadStrips(c.roadStrips, road2, color.roadStrips, 15);

  const obstacleCars1 = [obstacle.create(c.obstacle, c.road1, boundaryWidth)];
  const obstacleCars2 = [obstacle.create(c.obstacle, c.road2, boundaryWidth)];

  const car1 = playersCar.create(c.car1, color.player);
  const car2 = playersCar.create(c.car2, color.player);

  const boundaryLines = road.createBoundaries(road1, road2, boundaryWidth);

  const background = bg.create(bgTexture);

  return {
    road1,
    road2,
    roadStrips1,
    roadStrips2,
    obstacleCars1,
    obstacleCars2,
    car1,
    car2,
    boundaryLines,
    background
  }
}

const getCarOriginalShape = (rect) => {
  return {
    x: rect.x + 16,
    y: rect.y + 10,
    width: rect.width - 34,
    height: rect.height - 15
  }
}

const isCarCollided = (obstacles, car) => {
  for (const obs of obstacles) {
    const obsCar = getCarOriginalShape(obs);
    const playerCar = getCarOriginalShape(car);

    if (r.CheckCollisionRecs(obsCar, playerCar)) {
      return true;
    }
  }

  return false;
}

const updateState = ({ obstacleCars1, obstacleCars2, car1, car2, game }) => {
  if (isCarCollided(obstacleCars1, car1)) {
    return { ...game, isOver: true, winner: "Player 2" };
  }

  if (isCarCollided(obstacleCars2, car2)) {
    return { ...game, isOver: true, winner: "Player 1" };
  }

  return game;
}

const takeGameEntry = (game) => {
  //  r.DrawRectangle(0, 0, c.screen.width, c.screen.height, c.colorPalette.gameOver);
  console.log("yash")
  r.DrawText("Left Side Player Name:", 300, 700, 50, r.WHITE);
  r.DrawText("Right Side Player Name:", 900, 700, 50, r.WHITE);
  //press enter to play

}

const drawGameOverIfRequired = (game) => {
  if (game.isOver) {
    r.DrawRectangle(0, 0, c.screen.width, c.screen.height, c.colorPalette.gameOver);

    r.DrawText("Game Over", 100, 100, 300, r.SKYBLUE);
    r.DrawText(`${game.winner} Won`, 500, 500, 100, r.BLACK);
    r.DrawText("Press R to restart", 300, 700, 50, r.WHITE);
    r.DrawText("Press Q to quit", 900, 700, 50, r.WHITE);
  }
}

module.exports = {
  updateState,
  createElements,
  drawGameOverIfRequired,
  takeGameEntry
}