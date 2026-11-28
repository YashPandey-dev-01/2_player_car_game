const r = require("raylib");
const { road1, obstacle } = require("./config");

const getRandomNumber = function (lowerBound, upperBound) {
  const randomNumberInRange = lowerBound + Math.random() * (upperBound - lowerBound);

  return Math.round(randomNumberInRange);
}

const create = function (obstacleConfig, road, color) {
  const lowerBoundX = road.x;
  const upperBoundY = road.x + road.width - obstacleConfig.width;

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

const addNewObstacle = function (obstacles, obstacleConfig, road) {
  if (isObstacleInScreen(obstacles[0].y)) {
    const obsColor = obstacles[0].color;
    const newObs = create(obstacleConfig, road, obsColor);
    obstacles.unshift(newObs);
  }

  return obstacles;
}

const updateobstaclesPos = function (obstacles, obstacleConfig) {
  for (const obs of obstacles) {
    obs.y += obstacleConfig.speed;
  }

  return obstacles;
}
const update = function (obstacles, obstacleConfig, road) {
  obstacles = updateobstaclesPos(obstacles, obstacleConfig)
  obstacles = addNewObstacle(obstacles, obstacleConfig, road);
  obstacles = handleObstacleOutOfBound(obstacles);

  return obstacles;
}

const draw = function (obstacles) {
  for (const obs of obstacles) {
    r.DrawRectangle(obs.x, obs.y, obs.width, obs.height, obs.color);
  }
}

module.exports = {
  create,
  draw,
  update
}