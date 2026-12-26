const r = require("raylib");

const createRoad = function (gameDimension, mode) {
  const createStrip = function (stripY) {
    const x = roadShape.x + ((0.5 * roadShape.width) - (0.5 * roadStrips.width));
    return {
      x,
      y: stripY,
      width: roadStrips.width,
      height: roadStrips.height,
    }
  }

  const createStrips = function (n) {
    const strips = [];

    for (let stripIdx = 0; stripIdx < n; stripIdx++) {
      const stripY = stripIdx * (roadStrips.height + roadStrips.gap);
      const strip = createStrip(stripY);

      strips.push(strip);
    }

    return strips;
  }

  const isStripOutsideBound = (y, height) => (y - height) > r.GetScreenHeight();

  const createNewStrip = function () {
    const y = strips[0].y - (roadStrips.gap + roadStrips.height);

    return { ...strips[0], y };
  }

  const handleStripOutOfBound = function () {
    if (isStripOutsideBound(strips.at(-1).y, strips.at(-1).height)) {
      const newStrip = createNewStrip();

      strips.unshift(newStrip);
      strips.pop();
    }
  }

  const isSpeedIncrementPossible = (gameInfo) => {
    return Number.isInteger(gameInfo.score / gameInfo.speedIncreasePoint) &&
      roadStrips.speedThreshold > roadStrips.speed
  }

  const findSpeed = (dt, gameInfo, speed) => {
    return isSpeedIncrementPossible(gameInfo) ? speed + (1 * dt) : speed;
  }

  const updateStripsPos = (dt, gameInfo) => {
    roadStrips.speed = findSpeed(dt, gameInfo, roadStrips.speed);

    for (const strip of strips) {
      strip.y += roadStrips.speed;
    }
  }

  const roadWidth = (mode === "multi") ? 400 : 520;

  const roadShape = {
    x: (gameDimension.width / 2) - (roadWidth / 2),
    y: 0,
    width: roadWidth,
    height: gameDimension.height
  };

  const roadStrips = {
    width: 20,
    height: 70,
    gap: 150,
    speed: 10,
    speedThreshold: 20
  };

  const color = {
    road: { r: 40, g: 40, b: 40, a: 255 },
    roadStrips: { r: 200, g: 200, b: 200, a: 255 }
  };

  const strips = createStrips(15);

  return {
    update: function (dt, gameInfo) {
      updateStripsPos(dt, gameInfo);
      handleStripOutOfBound();
    },

    draw: function () {
      r.DrawRectangleRec(roadShape, color.road);
      strips.forEach((strip) => r.DrawRectangleRec(strip, color.roadStrips));
    },

    getRandomX: function (objWidth) {
      const upperBound = roadShape.x + roadShape.width - objWidth;
      return r.GetRandomValue(roadShape.x, upperBound);
    },

    isInsideLeftEdge: function (x) {
      return x > roadShape.x
    },

    isInsideRightEdge: function (x, width) {
      return (x + width) < (roadShape.x + roadShape.width);
    },

    getLeftMostPossibleX: function () {
      return roadShape.x;
    },

    getRightMostPossibleX: function (width) {
      return (roadShape.x + roadShape.width) - width;
    }
  }
}

module.exports = {
  createRoad
}