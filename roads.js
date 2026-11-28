// const r = require("raylib");

// const createRoad = function (roadConfig, color) {
//   return { ...roadConfig, color };
// }

// const createStrip = function (roadStripsConfig, road, color, yOfStrip) {
//   const x = road.x + ((0.5 * road.width) - (0.5 * roadStripsConfig.width));

//   return {
//     x,
//     y: yOfStrip,
//     width: roadStripsConfig.width,
//     height: roadStripsConfig.height,
//     color
//   }
// }

// const createRoadStrips = function (roadStripsConfig, road, color, n) {
//   const strips = [];

//   for (let i = 0; i < n; i++) {
//     const stripY = i * (roadStripsConfig.height + roadStripsConfig.gap);
//     const strip = createStrip(roadStripsConfig, road, color, stripY);
//     strips.push(strip);
//   }

//   return strips;
// }

// const isStripOutsideBound = function (yPos, height) {
//   const screenHeight = r.GetScreenHeight();

//   return yPos - height > screenHeight;
// }

// const createNewStrip = function (strips, stripConfig) {
//   const y = strips[0].y + (stripConfig.gap + stripConfig.height);
//   return { ...strips[0], y };
// }

// const handleStripOutOfBound = function (strips, stripConfig) {
//   if (isStripOutsideBound(strips.at(-1).y, strips.at(-1).height)) {
//     const newStrip = createNewStrip(strips, stripConfig);

//     strips.unshift(newStrip);
//     strips.pop();
//   }

//   return strips;
// }

// const updateStripsPos = function (strips, stripConfig) {
//   for (const strip of strips) {
//     strip.y += stripConfig.speed;
//   }

//   return strips;
// }
// const updateRoadStrips = function (strips, stripConfig) {
//   strips = updateStripsPos(strips, stripConfig)
//   strips = handleStripOutOfBound(strips, stripConfig);

//   return strips;
// }

// const drawRoad = function (road) {
//   r.DrawRectangle(road.x, road.y, road.width, road.height, road.color);
// }

// const drawRoadStrips = function (strips) {
//   for (const strip of strips) {
//     r.DrawRectangle(strip.x, strip.y, strip.width, strip.height, strip.color)
//   }
// }

// module.exports = {
//   createRoad,
//   drawRoad,
//   createRoadStrips,
//   drawRoadStrips,
//   updateRoadStrips
// }

const r = require("raylib");
const { roadStrips } = require("./config.js");

const createRoad = function (roadConfig, color) {
  return { ...roadConfig, color };
}

const createStrip = function (roadStripsConfig, road, color, yOfStrip) {
  const x = road.x + ((0.5 * road.width) - (0.5 * roadStripsConfig.width));

  return {
    x,
    y: yOfStrip,
    width: roadStripsConfig.width,
    height: roadStripsConfig.height,
    color
  }
}

const createRoadStrips = function (roadStripsConfig, road, color, n) {
  const strips = [];

  for (let i = 0; i < n; i++) {
    const stripY = i * (roadStripsConfig.height + roadStripsConfig.gap);
    const strip = createStrip(roadStripsConfig, road, color, stripY);
    strips.push(strip);
  }

  return strips;
}

const isStripOutsideBound = function (yPos, height) {
  const windowHeight = r.GetScreenHeight();

  return yPos - height > windowHeight;
}

const createNewStrip = function (strips, stripConfig) {
  const y = strips[0].y - (stripConfig.gap + stripConfig.height);
  return { ...strips[0], y };
}

const handleStripOutOfBound = function (strips, stripConfig) {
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

const updateStripsPos = function (strips, stripConfig) {
  for (const strip of strips) {
    strip.y += stripConfig.speed;
  }

  return strips;
}
const updateRoadStrips = function (strips, stripConfig) {
  strips = updateStripsPos(strips, stripConfig)
  strips = handleStripOutOfBound(strips, stripConfig);

  return strips;
}

const drawRoad = function (road) {
  r.DrawRectangle(road.x, road.y, road.width, road.height, road.color);
}

const drawRoadStrips = function (strips) {
  for (const strip of strips) {
    r.DrawRectangle(strip.x, strip.y, strip.width, strip.height, strip.color)
  }
}

module.exports = {
  createRoad,
  drawRoad,
  createRoadStrips,
  drawRoadStrips,
  updateRoadStrips
}