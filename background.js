const r = require("raylib");

const create = (texture) => {
  const screenWidth = r.GetScreenWidth();
  const screenHeight = r.GetScreenHeight();

  return {
    texture,
    source: { x: 0, y: 0, width: texture.width, height: texture.height },
    origin: r.Vector2(0, 0),
    destinations: [
      { x: 0, y: 0, width: screenWidth, height: screenHeight },
      { x: 0, y: -1 * screenHeight, width: screenWidth, height: screenHeight },
      { x: 0, y: -2 * screenHeight, width: screenWidth, height: screenHeight },
    ]
  }
}

const findSpeed = (game, speed, maxSpeed) => {
  return Number.isInteger(game.score / game.speedIncreasePoint) && maxSpeed > speed ?
    speed + 1 :
    speed;
}

const update = (background, backgroundConfig, game) => {
  for (const destination of background.destinations) {
    const screenHeight = r.GetScreenHeight();

    if (destination.y > screenHeight) {
      const y = background.destinations.at(-1).y - screenHeight;
      const newDestination = { ...destination, y };

      background.destinations.shift();
      background.destinations.push(newDestination);
    }

    backgroundConfig.speed = findSpeed(game, backgroundConfig.speed, backgroundConfig.maxSpeed);
    destination.y += backgroundConfig.speed;
  }

  return background;
}

const draw = (background) => {
  for (const destination of background.destinations) {
    r.DrawTexturePro(background.texture, background.source, destination, background.origin, 0, r.WHITE);
  }
}

module.exports = {
  create,
  draw,
  update
} 
