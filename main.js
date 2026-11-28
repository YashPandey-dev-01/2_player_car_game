const r = require("raylib");
const c = require("./config.js");
const road = require("./roads.js");
const obstacle = require("./obstacle.js")
const playersCar = require("./players.js");
const { areRectsCollided } = require("./math.js")

const setup = function () {
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(c.screen.width, c.screen.height, "2 Player Car Game");
  r.SetTargetFPS(c.screen.fps);
}

const tearDown = function () {
  r.CloseWindow();
}

const initializeGame = function () {
  const road1 = road.createRoad(c.road1, c.colorPalette.road);
  const road2 = road.createRoad(c.road2, c.colorPalette.road);
  const roadStrips1 = road.createRoadStrips(c.roadStrips, road1, c.colorPalette.roadStrips, 15);
  const roadStrips2 = road.createRoadStrips(c.roadStrips, road2, c.colorPalette.roadStrips, 15);
  const obstacleCars1 = [obstacle.create(c.obstacle, c.road1, c.colorPalette.obstacle)];
  const obstacleCars2 = [obstacle.create(c.obstacle, c.road2, c.colorPalette.obstacle)];
  const car1 = playersCar.create(c.car1, c.colorPalette.player);
  const car2 = playersCar.create(c.car2, c.colorPalette.player);
  const game = { isOver: false, player1Win: false, player2Win: false };

  return { road1, road2, roadStrips1, roadStrips2, obstacleCars1, obstacleCars2, car1, car2, game };
}

const getRectShape = function (rect) {
  return {
    x1: rect.x,
    y1: rect.y,
    x2: rect.x + rect.width,
    y2: rect.y + rect.height
  }
}

const isCarCollided = function (obstacles, car) {
  for (const obs of obstacles) {
    const rect1 = getRectShape(obs);
    const rect2 = getRectShape(car);

    if (areRectsCollided(rect1, rect2)) {
      return true;
    }
  }

  return false;
}

const isGameOver = function ({ obstacleCars1, obstacleCars2, car1, car2, game }) {
  if (isCarCollided(obstacleCars1, car1)) {
    game.isOver = true;
    game.player2Win = true;
  }

  if (isCarCollided(obstacleCars2, car2)) {
    game.isOver = true;
    game.player1Win = true;
  }

  return game;
}

const update = function (world) {
  isGameOver(world);

  if (world.game.isOver) {
    if (r.IsKeyPressed(r.KEY_R)) {
      Object.assign(world, initializeGame());
    }
    return;
  }

  world.roadStrips1 = road.updateRoadStrips(world.roadStrips1, c.roadStrips);
  world.roadStrips2 = road.updateRoadStrips(world.roadStrips2, c.roadStrips);

  world.obstacleCars1 = obstacle.update(world.obstacleCars1, c.obstacle, world.road1);
  world.obstacleCars2 = obstacle.update(world.obstacleCars2, c.obstacle, world.road2);

  world.car1 = playersCar.updateCar1(world.car1, world.road1);
  world.car2 = playersCar.updateCar2(world.car2, world.road2);
}

const drawGameOver = function (game) {
  r.DrawRectangle(0, 0, c.screen.width, c.screen.height, c.colorPalette.gameOver);
  r.DrawText("Game Over", 100, 100, 300, r.RED);

  if (game.player1Win && game.player2Win) {
    r.DrawText("Match Drawn", 500, 500, 100, r.BLACK);
  }
  else if (game.player1Win) {
    r.DrawText("Player 1 Won", 500, 500, 100, r.BLACK);
  }
  else {
    r.DrawText("Player 2 Won", 500, 500, 100, r.BLACK);
  }

  r.DrawText("Press R to restart", 300, 700, 50, r.WHITE);
  r.DrawText("Press Q to quit", 900, 700, 50, r.WHITE);
}

const draw = function (world) {
  r.BeginDrawing();
  r.ClearBackground(c.colorPalette.background);

  if (world.game.isOver) {
    drawGameOver(world.game);
    r.EndDrawing();
    return;
  }

  road.drawRoad(world.road1);
  road.drawRoad(world.road2);
  road.drawRoadStrips(world.roadStrips1);
  road.drawRoadStrips(world.roadStrips2);

  obstacle.draw(world.obstacleCars1);
  obstacle.draw(world.obstacleCars2);

  playersCar.draw(world.car1);
  playersCar.draw(world.car2);

  r.EndDrawing();
}

const loop = function (world) {
  while (!r.WindowShouldClose()) {
    if (r.IsKeyPressed(r.KEY_Q)) {
      return;
    }

    update(world);
    draw(world);
  }
}

const sketch = function () {
  const world = initializeGame();
  loop(world);
}



const main = function () {
  setup();
  sketch();
  tearDown();
}

main();