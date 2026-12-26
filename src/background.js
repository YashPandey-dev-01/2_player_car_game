const r = require("raylib");

const createBg = function (gameDimensions) {
  const isSpeedIncrementPossible = function (gameInfo) {
    return Number.isInteger(gameInfo.score / gameInfo.speedIncreasePoint) &&
      speedThreshold > speed;
  }

  const findSpeed = function (dt, gameInfo) {
    return isSpeedIncrementPossible(gameInfo) ? speed + (1 * dt) : speed;
  }

  const handleBgOutOfBound = function () {
    const screenHeight = r.GetScreenHeight();
    const firstDest = currTexture.destinations[0];

    if (firstDest.y > screenHeight) {
      const y = currTexture.destinations.at(-1).y - screenHeight;
      const newDestination = { ...firstDest, y };

      currTexture.destinations.shift();
      currTexture.destinations.push(newDestination);
    }
  }

  const updateBgPos = function (dt, gameInfo) {
    speed = findSpeed(dt, gameInfo);

    for (const destination of currTexture.destinations) {
      destination.y += speed;
    }
  }

  const { width, height } = gameDimensions;

  const textureDestinations = [
    { x: 0, y: 0, width, height },
    { x: 0, y: -1 * height, width, height },
    { x: 0, y: -2 * height, width, height },
  ];

  const singlePlayerBg = r.LoadTexture("./assets/singlePlayerBg.png");
  const multiPlayerBg = r.LoadTexture("./assets/multiPlayerBg.png");

  const singlePlayerTextures = {
    img: singlePlayerBg,
    source: { x: 0, y: 0, width: singlePlayerBg.width, height: singlePlayerBg.height },
    origin: r.Vector2(0, 0),
    destinations: textureDestinations
  }

  const multiPlayerTextures = {
    img: multiPlayerBg,
    source: { x: 0, y: 0, width: multiPlayerBg.width, height: multiPlayerBg.height },
    origin: r.Vector2(0, 0),
    destinations: textureDestinations
  }

  const speedThreshold = 16;
  let speed = 8;
  let currTexture;

  return {
    update: function (dt, gameInfo, mode) {
      currTexture = (mode === "single") ? singlePlayerTextures : multiPlayerTextures;
      updateBgPos(dt, gameInfo);
      handleBgOutOfBound();
    },

    draw: function () {
      for (const destination of currTexture.destinations) {
        r.DrawTexturePro(currTexture.img, currTexture.source, destination, currTexture.origin, 0, r.WHITE);
      }
    }
  }
}

module.exports = {
  createBg
}