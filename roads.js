const r = require("raylib");

const createBoundaries = (road1, road2, width) => {
  const height = r.GetScreenHeight();
  const boundaries = [];

  boundaries.push({
    x: road1.x,
    y: 0,
    width,
    height
  });

  boundaries.push({
    x: road1.x + road1.width - width,
    y: 0,
    width,
    height
  });

  boundaries.push({
    x: road2.x,
    y: 0,
    width,
    height
  });

  boundaries.push({
    x: road2.x + road2.width - width,
    y: 0,
    width,
    height
  });

  return boundaries;
}

const createRoad = (roadConfig, color) => {
  return { ...roadConfig, color };
}

const createStrip = (roadStripsConfig, road, color, yOfStrip) => {
  const x = road.x + ((0.5 * road.width) - (0.5 * roadStripsConfig.width));

  return {
    x,
    y: yOfStrip,
    width: roadStripsConfig.width,
    height: roadStripsConfig.height,
    color
  }
}

const createRoadStrips = (roadStripsConfig, road, color, n) => {
  const strips = [];

  for (let i = 0; i < n; i++) {
    const stripY = i * (roadStripsConfig.height + roadStripsConfig.gap);
    const strip = createStrip(roadStripsConfig, road, color, stripY);

    strips.push(strip);
  }

  return strips;
}

const isStripOutsideBound = (yPos, height) => {
  const windowHeight = r.GetScreenHeight();

  return yPos - height > windowHeight;
}

const createNewStrip = (strips, stripConfig) => {
  const y = strips[0].y - (stripConfig.gap + stripConfig.height);

  return { ...strips[0], y };
}

const handleStripOutOfBound = (strips, stripConfig) => {
  for (const strip of strips) {
    if (isStripOutsideBound(strip.y, strip.height)) {
      const newStrip = createNewStrip(strips, stripConfig);

      strips.unshift(newStrip);
      strips.pop();

      break;
    }
  }

  return strips;
}


const findSpeed = (game, speed, maxSpeed) => {
  return Number.isInteger(game.score / game.speedIncreasePoint) && maxSpeed > speed ?
    speed + 1 :
    speed;
}

const updateStripsPos = (strips, stripConfig, game) => {
  stripConfig.speed = findSpeed(game, stripConfig.speed, stripConfig.maxSpeed);

  for (const strip of strips) {
    strip.y += stripConfig.speed;
  }

  return strips;
}

const updateRoadStrips = (strips, stripConfig, game) => {
  strips = updateStripsPos(strips, stripConfig, game)
  strips = handleStripOutOfBound(strips, stripConfig);

  return strips;
}

const drawRoad = (road) => {
  r.DrawRectangle(road.x, road.y, road.width, road.height, road.color);
}

const drawRoadStrips = (strips) => {
  for (const strip of strips) {
    r.DrawRectangle(strip.x, strip.y, strip.width, strip.height, strip.color);
  }
}

const drawBoundaries = (boundaries, color) => {
  for (const boundary of boundaries) {
    r.DrawRectangleRec(boundary, color);
  }
}

module.exports = {
  createRoad,
  drawRoad,
  createRoadStrips,
  drawRoadStrips,
  updateRoadStrips,
  createBoundaries,
  drawBoundaries
};