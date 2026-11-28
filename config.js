const screen = {
  width: 1720,
  height: 1035,
  fps: 60
}

const roadsWidth = 400;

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
  width: 10,
  height: 70,
  gap: 150,
  speed: 10
}

const obstacle = {
  width: 60,
  height: 100,
  speed: 7
}

const car1 = {
  x: road1.x + 20,
  y: screen.height - 250,
  height: 100,
  width: 60,
  movementSpeed: 7
}

const car2 = {
  x: road2.x + 20,
  y: screen.height - 250,
  height: 100,
  width: 60,
  movementSpeed: 7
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