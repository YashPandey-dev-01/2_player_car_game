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
  width: 30,
  height: 50,
  gap: 60,
  speed: 2
}

const obstacle = {
  width: 60,
  height: 100,
  speed: 5
}

const colorPalette = {
  background: { r: 0, g: 100, b: 0, a: 255 },
  road: { r: 20, g: 20, b: 20, a: 255 },
  roadStrips: { r: 255, g: 255, b: 255, a: 255 },
  obstacle: { r: 255, g: 15, b: 105, a: 255 }
}

module.exports = {
  screen,
  road1,
  road2,
  roadStrips,
  colorPalette,
  obstacle
}