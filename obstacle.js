const r = require("raylib");

const create = (obstacleConfig, road, boundaryWidth) => {
  const lowerBoundX = road.x + boundaryWidth;
  const upperBoundX = road.x + road.width - obstacleConfig.width - boundaryWidth;

  const x = r.GetRandomValue(lowerBoundX, upperBoundX);
  const y = r.GetRandomValue(-500, -300);

  const colorIndex = r.GetRandomValue(0, obstacleConfig.carColors.length - 1);

  return {
    x,
    y,
    width: obstacleConfig.width,
    height: obstacleConfig.height,
    color: obstacleConfig.carColors[colorIndex]
  }
}

const isObstacleOutOfBound = (yPos, height) => {
  const windowHeight = r.GetScreenHeight();

  return yPos - height > windowHeight;
}

const handleObstacleOutOfBound = (obstacles) => {
  if (isObstacleOutOfBound(obstacles.at(-1).y, obstacles.at(-1).height)) {
    obstacles.pop();
  }

  return obstacles;
}

const isObstacleInScreen = (yPos) => {
  return yPos > 0;
}

const addNewObstacle = (obstacles, obstacleConfig, road, boundaryWidth) => {
  if (isObstacleInScreen(obstacles[0].y)) {
    const newObs = create(obstacleConfig, road, boundaryWidth);
    obstacles.unshift(newObs);
  }

  return obstacles;
}

const findSpeed = (game, speed, maxSpeed) => {
  return Number.isInteger(game.score / game.speedIncreasePoint) && maxSpeed > speed ?
    speed + 1 :
    speed;
}

const updateobstaclesPos = (obstacles, obstacleConfig, game) => {
  obstacleConfig.speed = findSpeed(game, obstacleConfig.speed, obstacleConfig.maxSpeed);

  for (const obs of obstacles) {
    obs.y += obstacleConfig.speed;
  }

  return obstacles;
}

const update = (obstacles, obstacleConfig, road, boundaryWidth, game) => {
  obstacles = updateobstaclesPos(obstacles, obstacleConfig, game)
  obstacles = addNewObstacle(obstacles, obstacleConfig, road, boundaryWidth);
  obstacles = handleObstacleOutOfBound(obstacles);

  return obstacles;
}

const draw = (obstacles, texture) => {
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
