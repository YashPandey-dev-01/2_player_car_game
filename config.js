const r = require("raylib");

const screen = {
  width: 1720,
  height: 1000,
  fps: 60
}

const roadsWidth = 600;

const road1 = {
  x: (0.25 * screen.width) - (0.5 * roadsWidth),
  y: 0,
  width: roadsWidth,
  height: screen.height
}

const road2 = {
  x: (0.75 * screen.width) - (0.5 * roadsWidth),
  y: 0,
  width: roadsWidth,
  height: screen.height
}

const roadStrips = {
  width: 20,
  height: 70,
  gap: 150,
  speed: 0,
  initialSpeed: 10,
  boundaryStripsWidth: 30
}

const obstacle = {
  width: 100,
  height: 100,
  initialSpeed: 10,
  speed: 0
}

const car1 = {
  x: road1.x + 20,
  y: screen.height - 250,
  height: 150,
  width: 150,
  movementSpeed: 7,
  moveLeftKey: r.KEY_A,
  moveRightKey: r.KEY_D
}

const car2 = {
  x: road2.x + 20,
  y: screen.height - 250,
  height: 150,
  width: 150,
  movementSpeed: 7,
  moveLeftKey: r.KEY_LEFT,
  moveRightKey: r.KEY_RIGHT
}

const colorPalette = {
  background: { r: 0, g: 100, b: 0, a: 255 },
  road: { r: 20, g: 20, b: 20, a: 255 },
  roadStrips: { r: 200, g: 200, b: 200, a: 255 },
  obstacle: { r: 255, g: 15, b: 105, a: 255 },
  player: { r: 10, g: 255, b: 105, a: 255 },
  gameOver: { r: 100, g: 100, b: 100, a: 255 },
}

module.exports = {
  screen,
  road1,
  road2,
  roadStrips,
  colorPalette,
  obstacle,
  car1,
  car2
}