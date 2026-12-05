const r = require("raylib");
const c = require("./config.js");
const road = require("./roads.js");
const obstacle = require("./obstacle.js")
const playersCar = require("./players.js");
const { areRectsCollided } = require("./math.js")

const setup = function () {
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(c.screen.width, c.screen.height, "2 Player Car Game");
  r.InitAudioDevice();
  r.SetTargetFPS(c.screen.fps);
}

const tearDown = function (world) {
  r.CloseAudioDevice();
  r.UnloadTexture(world.carTexture);

  //fix it
  // world.obsTextures.map(r.UnloadTexture);
  //sound
  // r.UnloadTexture(world.backgroundTexture);

  r.CloseWindow();
}

const createbackground = function (texture) {
  return {
    texture,
    source: { x: 0, y: 0, width: texture.width, height: texture.height },
    origin: r.Vector2(0, 0),
    destinations: [
      { x: 0, y: 0, width: c.screen.width, height: c.screen.height },
      { x: 0, y: -1 * c.screen.height, width: c.screen.width, height: c.screen.height },
      { x: 0, y: -2 * c.screen.height, width: c.screen.width, height: c.screen.height },
      // { x: 0, y: -3 * c.screen.height, width: c.screen.width, height: c.screen.height },
      // { x: 0, y: -4 * c.screen.height, width: c.screen.width, height: c.screen.height },
      // { x: 0, y: -5 * c.screen.height, width: c.screen.width, height: c.screen.height },
      // { x: 0, y: -6 * c.screen.height, width: c.screen.width, height: c.screen.height },
    ]
  }
}

const initializeGame = function () {
  const gameSound = r.LoadMusicStream("sound.mp3");

  const carTexture = r.LoadTexture("./images/car.png");
  const backgroundTexture = r.LoadTexture("./images/background.png");

  const color = c.colorPalette;
  const boundaryWidth = c.roadStrips.boundaryStripsWidth;

  c.roadStrips.speed = c.roadStrips.initialSpeed;
  c.obstacle.speed = c.obstacle.initialSpeed;
  c.background.speed = c.background.initialSpeed;

  const road1 = road.createRoad(c.road1, color.road);
  const road2 = road.createRoad(c.road2, color.road);

  const roadStrips1 = road.createRoadStrips(c.roadStrips, road1, color.roadStrips, 15);
  const roadStrips2 = road.createRoadStrips(c.roadStrips, road2, color.roadStrips, 15);

  const obstacleCars1 = [obstacle.create(c.obstacle, c.road1, boundaryWidth)];
  const obstacleCars2 = [obstacle.create(c.obstacle, c.road2, boundaryWidth)];

  const car1 = playersCar.create(c.car1, color.player);
  const car2 = playersCar.create(c.car2, color.player);

  const boundaryLines = road.createBoundaries(road1, road2, boundaryWidth);

  const background = createbackground(backgroundTexture);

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
    boundaryLines,
    background,
    gameSound
  };
}

const getCarOriginalShape = function (rect) {
  return {
    x: rect.x + 16,
    y: rect.y + 10,
    width: rect.width - 34,
    height: rect.height - 15
  }
}

const isCarCollided = function (obstacles, car) {
  for (const obs of obstacles) {
    const obsCar = getCarOriginalShape(obs);
    const playerCar = getCarOriginalShape(car);

    if (areRectsCollided(obsCar, playerCar)) {
      return true;
    }
  }

  return false;
}

const isGameOver = function ({ obstacleCars1, obstacleCars2, car1, car2, game }) {
  // if (isCarCollided(obstacleCars1, car1)) {
  //   game.isOver = true;
  //   game.player2Win = true;
  // }

  if (isCarCollided(obstacleCars2, car2)) {
    game.isOver = true;
    game.player1Win = true;
  }

  return game;
}

//forBackground

const findSpeed = function (game, speed, maxSpeed) {
  return Number.isInteger(game.score / game.speedIncreasePoint) && maxSpeed > speed ? speed + 1 : speed;
}


const updateBackground = function (background, backgroundConfig, game) {
  backgroundConfig.speed = findSpeed(game, backgroundConfig.speed, backgroundConfig.maxSpeed);

  for (const destination of background.destinations) {
    if (destination.y > r.GetScreenHeight()) {
      const newDestination = { ...destination, y: background.destinations.at(-1).y - r.GetScreenHeight() };
      console.log(newDestination)
      background.destinations.shift();
      background.destinations.push(newDestination);
    }
    destination.y += backgroundConfig.speed;
  }

  return background;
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

  world.background = updateBackground(world.background, c.background, world.game);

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

const drawBackground = function (background) {
  for (const destination of background.destinations) {
    r.DrawTexturePro(background.texture, background.source, destination, background.origin, 0, r.WHITE);
  }
}

const draw = function (world) {
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  if (world.game.isOver) {
    drawGameOver(world.game);
    r.EndDrawing();
    return;
  }

  drawBackground(world.background);

  road.drawRoad(world.road1);
  road.drawRoad(world.road2);

  road.drawRoadStrips(world.roadStrips1);
  road.drawRoadStrips(world.roadStrips2);

  road.drawBoundaries(world.boundaryLines, c.colorPalette.roadStrips);

  obstacle.draw(world.obstacleCars1, world.carTexture);
  obstacle.draw(world.obstacleCars2, world.carTexture);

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
    r.PlayMusicStream(world.gameSound);
    r.UpdateMusicStream(world.gameSound)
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