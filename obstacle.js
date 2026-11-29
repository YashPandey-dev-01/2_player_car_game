const r = require("raylib");
const { getRandomNumber } = require("./math.js")

const create = function (obstacleConfig, road, color, boundaryWidth) {
  const lowerBoundX = road.x + boundaryWidth;
  const upperBoundY = road.x + road.width - obstacleConfig.width - boundaryWidth;

  const x = getRandomNumber(lowerBoundX, upperBoundY);
  const y = getRandomNumber(-500, -300);

  return {
    x,
    y,
    width: obstacleConfig.width,
    height: obstacleConfig.height,
    color
  }
}

const isObstacleOutOfBound = function (yPos, height) {
  const windowHeight = r.GetScreenHeight();

  return yPos - height > windowHeight;
}

const handleObstacleOutOfBound = function (obstacles) {
  if (isObstacleOutOfBound(obstacles.at(-1).y, obstacles.at(-1).height)) {
    obstacles.pop();
  }

  return obstacles;
}

const isObstacleInScreen = function (yPos) {
  return yPos > 0;
}

const addNewObstacle = function (obstacles, obstacleConfig, road, boundaryWidth) {
  if (isObstacleInScreen(obstacles[0].y)) {
    const obsColor = obstacles[0].color;
    const newObs = create(obstacleConfig, road, obsColor, boundaryWidth);

    obstacles.unshift(newObs);
  }

  return obstacles;
}

const findSpeed = function (game, speed) {
  return Number.isInteger(game.score / game.speedIncreasePoint) ? speed + 1 : speed;
}

const updateobstaclesPos = function (obstacles, obstacleConfig, game) {
  obstacleConfig.speed = findSpeed(game, obstacleConfig.speed);

  for (const obs of obstacles) {
    obs.y += obstacleConfig.speed;
  }

  return obstacles;
}
const update = function (obstacles, obstacleConfig, road, boundaryWidth, game) {
  obstacles = updateobstaclesPos(obstacles, obstacleConfig, game)
  obstacles = addNewObstacle(obstacles, obstacleConfig, road, boundaryWidth);
  obstacles = handleObstacleOutOfBound(obstacles);

  return obstacles;
}

const draw = function (obstacles, texture) {
  for (const obs of obstacles) {
    const source = { x: 0, y: 0, width: texture.width, height: texture.height };
    const destination = { x: obs.x, y: obs.y, width: obs.width, height: obs.height };
    const origin = r.Vector2(0, 0);

    r.DrawTexturePro(texture, source, destination, origin, 0, r.WHITE);
  }
}

module.exports = {
  create,
  draw,
  update
}