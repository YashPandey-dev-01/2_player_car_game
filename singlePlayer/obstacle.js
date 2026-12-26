const r = require("raylib");

const createObstacles = function (road) {
  const createObs = function () {
    const shape = {
      width: carWidth,
      height: 100,
      x: road.getRandomX(carWidth),
      y: r.GetRandomValue(-500, -300)
    }

    const colorIndex = r.GetRandomValue(0, colors.length - 1);

    return { shape, color: colors[colorIndex], isHitByCar: false };
  }

  const isObstacleOutOfBound = (y, height) => y - height > r.GetScreenHeight();

  const handleObstacleOutOfBound = function () {
    if (isObstacleOutOfBound(obstacles.at(-1).shape.y, obstacles.at(-1).shape.height)) {
      obstacles.pop();
    }
  }

  const isObstacleOnScreen = (y) => y > 0;

  const addNewObstacle = function () {
    if (isObstacleOnScreen(obstacles[0].shape.y)) {
      const newObs = createObs();
      obstacles.unshift(newObs);
    }
  }

  const isSpeedIncrementPossible = (gameInfo) => {
    return Number.isInteger(gameInfo.score / gameInfo.speedIncreasePoint) &&
      speedThreshold > speed
  }

  const findSpeed = function (dt, gameInfo) {
    return isSpeedIncrementPossible(gameInfo) ? speed + (1 * dt) : speed;
  }

  const updateobstaclesPos = function (dt, gameInfo) {
    speed = findSpeed(dt, gameInfo);

    for (const obs of obstacles) {
      obs.shape.y += speed;
    }
  }

  const colors = [r.PINK, r.WHITE, r.GREEN, r.ORANGE, r.RAYWHITE, r.VIOLET, r.MAROON];
  const carWidth = 60;
  const obstacles = [createObs()];
  const texture = r.LoadTexture("./assets/car.png");
  const speedThreshold = 20;
  let speed = 10;

  return {
    update: function (dt, gameInfo) {
      updateobstaclesPos(dt, gameInfo);
      addNewObstacle();
      handleObstacleOutOfBound();
    },

    draw: function () {
      const source = { x: 210, y: 140, width: texture.width - 420, height: texture.height - 240 };
      const origin = r.Vector2(0, 0);

      obstacles.forEach((obs) => r.DrawTexturePro(texture, source, obs.shape, origin, 0, obs.color));
    },

    getTotalObsCount: function () {
      return obstacles.length;
    },

    getShape: function (obsIdx) {
      return { ...obstacles[obsIdx].shape };
    },

    isAlreadyCollided: function (obsIdx) {
      return obstacles[obsIdx].isHitByCar;
    },

    toggleCollisionStatus: function (obsIdx) {
      const obs = obstacles[obsIdx]
      obs.isHitByCar = !obs.isHitByCar;
    }
  }
}

module.exports = {
  createObstacles
}