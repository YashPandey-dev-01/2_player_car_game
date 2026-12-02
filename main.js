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

const tearDown = function (world) {
  r.UnloadTexture(world.carTexture);

  //fix it
  // world.obsTextures.map(r.UnloadTexture);

  r.UnloadTexture(world.backgroundTexture);

  r.CloseWindow();
}

const initializeGame = function () {
  const carTexture = r.LoadTexture("./images/player.png");
  // const obsTexture = r.LoadTexture("./images/obs.png");
  const backgroundTexture = r.LoadTexture("./images/background.png");

  const obsTextures = [
    r.LoadTexture("./images/obs.png"),
    // r.LoadTexture("./images/obs1.png"),
    // r.LoadTexture("./images/obs2.png"),
    // r.LoadTexture("./images/obs3.png"),
    // r.LoadTexture("./images/obs4.png"),
    // r.LoadTexture("./images/obs5.png")
  ];

  const color = c.colorPalette;
  const boundaryWidth = c.roadStrips.boundaryStripsWidth;

  c.roadStrips.speed = c.roadStrips.initialSpeed;
  c.obstacle.speed = c.obstacle.initialSpeed;

  const road1 = road.createRoad(c.road1, color.road);
  const road2 = road.createRoad(c.road2, color.road);

  const roadStrips1 = road.createRoadStrips(c.roadStrips, road1, color.roadStrips, 15);
  const roadStrips2 = road.createRoadStrips(c.roadStrips, road2, color.roadStrips, 15);

  // const obstacleCars1 = [obstacle.create(c.obstacle, c.road1, color.obstacle, boundaryWidth)];
  // const obstacleCars2 = [obstacle.create(c.obstacle, c.road2, color.obstacle, boundaryWidth)];
  const obstacleCars1 = [obstacle.create(c.obstacle, c.road1, color.obstacle, boundaryWidth, obsTextures)];
  const obstacleCars2 = [obstacle.create(c.obstacle, c.road2, color.obstacle, boundaryWidth, obsTextures)];

  const car1 = playersCar.create(c.car1, color.player);
  const car2 = playersCar.create(c.car2, color.player);

  const boundaryLines = road.createBoundaries(road1, road2, boundaryWidth);

  const game = {
    isOver: false,
    player1Win: false,
    player2Win: false,
    score: 0,
    speedIncreasePoint: 1500
  };


  return {
    road1,
    road2,
    roadStrips1,
    roadStrips2,
    obstacleCars1,
    obstacleCars2,
    car1,
    car2,
    game,
    carTexture,
    obsTextures,
    boundaryLines,
    backgroundTexture
  };
}

const getObsCarShape = function (rect) {
  return {
    x: rect.x + 17,
    y: rect.y + 7,
    width: rect.width - 34,
    height: rect.height - 18
  }
}

const getPlayerCarShape = function (rect) {
  return {
    x: rect.x + 45,
    y: rect.y + 17,
    width: rect.width - 92,
    height: rect.height - 37
  }
}

const isCarCollided = function (obstacles, car) {
  for (const obs of obstacles) {
    const obsCar = getObsCarShape(obs);
    const playerCar = getPlayerCarShape(car);

    if (areRectsCollided(obsCar, playerCar)) {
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

  const boundaryWidth = c.roadStrips.boundaryStripsWidth;

  world.roadStrips1 = road.updateRoadStrips(world.roadStrips1, c.roadStrips, world.game);
  world.roadStrips2 = road.updateRoadStrips(world.roadStrips2, c.roadStrips, world.game);

  world.obstacleCars1 = obstacle.update(
    world.obstacleCars1,
    c.obstacle,
    world.road1,
    boundaryWidth,
    world.game,
    world.obsTextures
  );

  world.obstacleCars2 = obstacle.update(
    world.obstacleCars2,
    c.obstacle,
    world.road2,
    boundaryWidth,
    world.game,
    world.obsTextures
  );

  world.car1 = playersCar.update(world.car1, world.road1);
  world.car2 = playersCar.update(world.car2, world.road2);

  world.game.score += 1;
}

const drawGameOver = function (game) {
  r.DrawRectangle(0, 0, c.screen.width, c.screen.height, c.colorPalette.gameOver);
  r.DrawText("Game Over", 100, 100, 300, r.SKYBLUE);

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

  r.DrawTexture(world.backgroundTexture, 0, 0, r.WHITE);

  const source = { x: 0, y: 0, width: world.backgroundTexture.width, height: world.backgroundTexture.height };
  const destination = { x: 0, y: 0, width: c.screen.width, height: c.screen.height };
  const origin = r.Vector2(0, 0);
  r.DrawTexturePro(world.backgroundTexture, source, destination, origin, 0, r.WHITE);

  road.drawRoad(world.road1);
  road.drawRoad(world.road2);

  road.drawRoadStrips(world.roadStrips1);
  road.drawRoadStrips(world.roadStrips2);

  road.drawBoundaries(world.boundaryLines, c.colorPalette.roadStrips);

  obstacle.draw(world.obstacleCars1);
  obstacle.draw(world.obstacleCars2);

  playersCar.draw(world.car1, world.carTexture);
  playersCar.draw(world.car2, world.carTexture);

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

  return world;
}

const main = function () {
  setup();
  const world = sketch();
  tearDown(world);
}

main();