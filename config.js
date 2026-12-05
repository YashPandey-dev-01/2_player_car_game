const r = require("raylib");

const screen = {
  width: 1720,
  height: 1000,
  fps: 60
}

const roadsWidth = 530;

const road1 = {
  x: 220,
  y: 0,
  width: roadsWidth,
  height: screen.height
}

const road2 = {
  x: 995,
  y: 0,
  width: roadsWidth,
  height: screen.height
}

const background = {
  speed: 0,
  initialSpeed: 12,
  maxSpeed: 20,
}

const roadStrips = {
  width: 20,
  height: 70,
  gap: 150,
  speed: 0,
  initialSpeed: 12,
  maxSpeed: 20,
  boundaryStripsWidth: 30
}

const obstacle = {
  width: 90,
  height: 120,
  initialSpeed: 12,
  maxSpeed: 20,
  speed: 0,
  carColors: [r.PINK, r.WHITE, r.GREEN, r.ORANGE, r.RAYWHITE, r.VIOLET, r.MAROON]
}

const car1 = {
  x: road1.x + 20,
  y: screen.height - 250,
  height: 120,
  width: 90,
  movementSpeed: 7,
  color: { r: 41, g: 121, b: 255, a: 255 },
  moveLeftKey: r.KEY_A,
  moveRightKey: r.KEY_D
}

const car2 = {
  x: road2.x + 20,
  y: screen.height - 250,
  height: 120,
  width: 90,
  movementSpeed: 7,
  color: { r: 41, g: 121, b: 255, a: 255 },
  moveLeftKey: r.KEY_LEFT,
  moveRightKey: r.KEY_RIGHT
}

const colorPalette = {
  road: { r: 40, g: 40, b: 40, a: 255 },
  roadStrips: { r: 200, g: 200, b: 200, a: 255 },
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
  car2,
  background
}