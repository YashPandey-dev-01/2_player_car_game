const r = require("raylib");
const { findSpeed } = require("./utils");

const createBg = function (gameDimensions, mode) {
  const handleBgOutOfBound = function () {
    const screenHeight = r.GetScreenHeight();
    const firstDest = currTexture.destinations[0];

    if (firstDest.y > screenHeight) {
      const y = currTexture.destinations.at(-1).y - screenHeight;
      const newDestination = { ...firstDest, y };

      currTexture.destinations.shift();
      currTexture.destinations.push(newDestination);
    }
  };

  const updateBgPos = function (dt, gameInfo) {
    speed = findSpeed(dt, gameInfo, speed, speedThreshold);

    for (const destination of currTexture.destinations) {
      destination.y += speed;
    }
  };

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
  };

  const multiPlayerTextures = {
    img: multiPlayerBg,
    source: { x: 0, y: 0, width: multiPlayerBg.width, height: multiPlayerBg.height },
    origin: r.Vector2(0, 0),
    destinations: textureDestinations
  };

  const currTexture = (mode === "multi") ? multiPlayerTextures : singlePlayerTextures;
  const speedThreshold = 16;
  let speed = 8;

  return {
    update: function (dt, gameInfo) {
      updateBgPos(dt, gameInfo);
      handleBgOutOfBound();
    },

    draw: function () {
      for (const destination of currTexture.destinations) {
        r.DrawTexturePro(currTexture.img, currTexture.source, destination, currTexture.origin, 0, r.WHITE);
      }
    }
  };
};

module.exports = {
  createBg
};