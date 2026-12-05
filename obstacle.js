const r = require("raylib");
const { getRandomNumber } = require("./math.js")

const create = function (obstacleConfig, road, boundaryWidth) {
  const lowerBoundX = road.x + boundaryWidth;
  const upperBoundY = road.x + road.width - obstacleConfig.width - boundaryWidth;

  const x = getRandomNumber(lowerBoundX, upperBoundY);
  const y = getRandomNumber(-500, -300);

  const colorIndex = getRandomNumber(0, obstacleConfig.carColors.length - 1);

  return {
    x,
    y,
    width: obstacleConfig.width,
    height: obstacleConfig.height,
    color: obstacleConfig.carColors[colorIndex]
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

const addNewObstacle = function (obstacles, obstacleConfig, road, boundaryWidth, textures) {
  if (isObstacleInScreen(obstacles[0].y)) {
    const newObs = create(obstacleConfig, road, boundaryWidth);
    obstacles.unshift(newObs);
  }

  return obstacles;
}

const findSpeed = function (game, speed, maxSpeed) {
  return Number.isInteger(game.score / game.speedIncreasePoint) && maxSpeed > speed ? speed + 1 : speed;
}

const updateobstaclesPos = function (obstacles, obstacleConfig, game) {
  obstacleConfig.speed = findSpeed(game, obstacleConfig.speed, obstacleConfig.maxSpeed);

  for (const obs of obstacles) {
    obs.y += obstacleConfig.speed;
  }

  return obstacles;
}

const update = function (obstacles, obstacleConfig, road, boundaryWidth, game, textures) {
  obstacles = updateobstaclesPos(obstacles, obstacleConfig, game)
  obstacles = addNewObstacle(obstacles, obstacleConfig, road, boundaryWidth, textures);
  obstacles = handleObstacleOutOfBound(obstacles);

  return obstacles;
}

const draw = function (obstacles, texture) {
  for (const obs of obstacles) {
    const source = { x: 0, y: 0, width: texture.width, height: texture.height };
    const destination = { x: obs.x, y: obs.y, width: obs.width, height: obs.height };
    const origin = r.Vector2(0, 0);

    r.DrawTexturePro(texture, source, destination, origin, 0, obs.color);
  }
}

module.exports = {
  create,
  draw,
  update
} 
