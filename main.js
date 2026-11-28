const r = require("raylib");
const c = require("./config.js");
const road = require("./roads.js");
const obstacle = require("./obstacle.js")

const setup = function () {
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(c.screen.width, c.screen.height, "2 Player Car Game");
  r.SetTargetFPS(c.screen.fps);
}

const initializeGame = function () {
  const road1 = road.createRoad(c.road1, c.colorPalette.road);
  const road2 = road.createRoad(c.road2, c.colorPalette.road);
  const roadStrips1 = road.createRoadStrips(c.roadStrips, road1, c.colorPalette.roadStrips, 15);
  const roadStrips2 = road.createRoadStrips(c.roadStrips, road2, c.colorPalette.roadStrips, 15);
  const obstacleCars1 = [obstacle.create(c.obstacle, c.road1, c.colorPalette.obstacle)];
  const obstacleCars2 = [obstacle.create(c.obstacle, c.road2, c.colorPalette.obstacle)];

  return { road1, road2, roadStrips1, roadStrips2, obstacleCars1, obstacleCars2 };
}

const update = function (world) {
  world.roadStrips1 = road.updateRoadStrips(world.roadStrips1, c.roadStrips);
  world.roadStrips2 = road.updateRoadStrips(world.roadStrips2, c.roadStrips);

  world.obstacleCars1 = obstacle.update(world.obstacleCars1, c.obstacle, world.road1);
  world.obstacleCars2 = obstacle.update(world.obstacleCars2, c.obstacle, world.road2);
}

const draw = function (world) {
  r.BeginDrawing();
  r.ClearBackground(c.colorPalette.background);

  road.drawRoad(world.road1);
  road.drawRoad(world.road2);
  road.drawRoadStrips(world.roadStrips1);
  road.drawRoadStrips(world.roadStrips2);

  obstacle.draw(world.obstacleCars1);
  obstacle.draw(world.obstacleCars2);

  r.EndDrawing();
}

const loop = function (world) {
  while (!r.WindowShouldClose()) {
    update(world);
    draw(world);
  }
}

const sketch = function () {
  const world = initializeGame();
  loop(world);
}

const tearDown = function () {
  r.CloseWindow();
}

const main = function () {
  setup();
  sketch();
  tearDown();
}

main();