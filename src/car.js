const r = require("raylib");

const createCar = function (road) {
  const moveLeft = function () {
    shape.x -= speed;
  };

  const moveRight = function () {
    shape.x += speed;
  };

  const isSpeedIncrementPossible = function (gameInfo) {
    return Number.isInteger(gameInfo.score / gameInfo.speedIncreasePoint) &&
      speedThreshold > speed
  }

  const findSpeed = function (dt, gameInfo) {
    return isSpeedIncrementPossible(gameInfo) ? speed + (1 * dt) : speed;
  }

  const changeCarPos = function (moveLeftKey, moveRightKey) {
    if (r.IsKeyDown(moveLeftKey)) moveLeft();
    if (r.IsKeyDown(moveRightKey)) moveRight();
  }

  const carHeight = 100;
  const carWidth = 60;

  const shape = {
    x: road.getRandomX(carWidth),
    y: r.GetScreenHeight() - carHeight - 180,
    width: carWidth,
    height: carHeight
  };

  const texture = r.LoadTexture("./assets/car.png");
  const color = { r: 41, g: 121, b: 255, a: 255 };

  const speedThreshold = 10;
  let speed = 7;

  return {
    update: function (dt, gameInfo, moveLeftKey, moveRightKey) {
      speed = findSpeed(dt, gameInfo);
      changeCarPos(moveLeftKey, moveRightKey);

      if (!road.isInsideLeftEdge(shape.x)) shape.x = road.getLeftMostPossibleX();
      if (!road.isInsideRightEdge(shape.x, shape.width)) shape.x = road.getRightMostPossibleX(shape.width);
    },

    draw: function () {
      const source = { x: 210, y: 140, width: texture.width - 420, height: texture.height - 240 };
      const origin = r.Vector2(0, 0);
      r.DrawTexturePro(texture, source, shape, origin, 0, color);
    },

    changeCarOpacity: function (alpha) {
      color.a = alpha;
    },

    getShape: function () {
      return { ...shape };
    }
  }
}

module.exports = {
  createCar
}