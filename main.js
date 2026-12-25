const r = require("raylib");
const c = require("./config.js");
const road = require("./roads.js");
const obstacle = require("./obstacle.js")
const playersCar = require("./players.js");
const bg = require("./background.js");
const gameFunctions = require("./gameFunctions.js");

const setup = () => {
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(c.screen.width, c.screen.height, "2 Player Car Game");
  r.InitAudioDevice();
  r.SetTargetFPS(c.screen.fps);
}

const tearDown = (world) => {
  r.UnloadTexture(world.carTexture);
  r.UnloadTexture(world.bgTexture);
  r.UnloadTexture(world.carTexture);
  r.UnloadMusicStream(world.gameSound);

  r.CloseAudioDevice();
  r.CloseWindow();
}

const initializeGame = () => {
  const { gameSound, carTexture, bgTexture } = loadAssets();
  r.PlayMusicStream(gameSound);

  c.roadStrips.speed = c.roadStrips.initialSpeed;
  c.obstacle.speed = c.obstacle.initialSpeed;
  c.background.speed = c.background.initialSpeed;

  const game = {
    isOver: false,
    isEntryPhase: true,
    winner: null,
    score: 0,
    speedIncreasePoint: 1500
  };

  return { gameSound, carTexture, game, bgTexture, ...gameFunctions.createElements(bgTexture) };
}

const restartGameIfInstructed = (world) => {
  // drawGameOver()
  if (r.IsKeyPressed(r.KEY_R)) {
    reset(world);
  }
}

const updateRoadStrips = ({ roadStrips1, roadStrips2, game }) => {
  roadStrips1 = road.updateRoadStrips(roadStrips1, c.roadStrips, game);
  roadStrips2 = road.updateRoadStrips(roadStrips2, c.roadStrips, game);
}

const updateObstacleCars = ({ obstacleCars1, obstacleCars2, road1, road2, game }) => {
  obstacleCars1 = obstacle.update(
    obstacleCars1,
    c.obstacle,
    road1,
    c.roadStrips.boundaryStripsWidth,
    game,
  );

  obstacleCars2 = obstacle.update(
    obstacleCars2,
    c.obstacle,
    road2,
    c.roadStrips.boundaryStripsWidth,
    game,
  );
}

const updatePlayerCars = ({ car1, car2, road1, road2 }) => {
  car1 = playersCar.update(car1, road1);
  car2 = playersCar.update(car2, road2);
}

const update = (world) => {
  // world.game = gameFunctions.updateState(world);

  // while (world.game.isEntryPhase) {
  //   // gameFunctions.takeGameEntry(world.game);
  // }

  if (world.game.isOver) {
    restartGameIfInstructed(world);
    return;
  }

  world.background = bg.update(world.background, c.background, world.game);
  updateRoadStrips(world);
  updateObstacleCars(world);
  updatePlayerCars(world)

  r.UpdateMusicStream(world.gameSound);
  world.game.score += 1;
}

const updateAsPerState = (world) => {
  if (world.state === "playing") {
    update()
  } else {
    updateGameOver();
  }
}

const drawRoads = (road1, road2) => {
  road.drawRoad(road1);
  road.drawRoad(road2);
}

const drawRoadStrips = (roadStrips1, roadStrips2) => {
  road.drawRoadStrips(roadStrips1);
  road.drawRoadStrips(roadStrips2);
}

const drawObstacleCars = (obstacleCars1, obstacleCars2, carTexture) => {
  obstacle.draw(obstacleCars1, carTexture);
  obstacle.draw(obstacleCars2, carTexture);
}

const drawPlayersCar = (car1, car2, carTexture) => {
  playersCar.draw(car1, carTexture);
  playersCar.draw(car2, carTexture);
}

const draw = (world) => {
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  bg.draw(world.background);

  drawRoads(world.road1, world.road2);
  drawRoadStrips(world.roadStrips1, world.roadStrips2);
  road.drawBoundaries(world.boundaryLines, c.colorPalette.roadStrips);

  drawObstacleCars(world.obstacleCars1, world.obstacleCars2, world.carTexture);
  drawPlayersCar(world.car1, world.car2, world.carTexture);

  gameFunctions.drawGameOverIfRequired(world.game);

  r.EndDrawing();
}



const loop = (world) => {
  while (!r.WindowShouldClose()) {
    if (r.IsKeyPressed(r.KEY_Q)) {
      return;
    }

    update(world);
    draw(world);
  }
}

const playGame = () => {
  const world = initializeGame();
  loop(world);
  return world;
}

const main = () => {
  setup();
  const world = playGame();

  tearDown(world);
}

main();

function loadAssets() {
  const gameSound = r.LoadMusicStream("sound.mp3");
  const carTexture = r.LoadTexture("./images/car.png");
  const bgTexture = r.LoadTexture("./images/background.png");
  return { gameSound, carTexture, bgTexture };
}
