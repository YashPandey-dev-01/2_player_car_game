const r = require("raylib");
const { createGame } = require("./src/game.js");

const setup = () => {
  const screen = {
    width: 1720,
    height: 1050,
  };
  const FPS = 60;

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.width, screen.height, "Car game");
  r.SetTargetFPS(FPS);
  r.InitAudioDevice();

  const mode = "multi";
  let games;

  if (mode === "single") {
    const gameDimensions = { ...screen };
    games = { game1: createGame(gameDimensions), game2: null };
  } else {
    const gameDimensions = { ...screen, width: screen.width / 2 };
    games = { game1: createGame(gameDimensions), game2: createGame(gameDimensions) };
  }

  return { games, mode, screen };
}

const update = (games, mode) => {
  if (mode === "multi") {
    games.game1.update(r.KEY_A, r.KEY_D);
    games.game2.update(r.KEY_LEFT, r.KEY_RIGHT);
    return;
  }

  games.game1.update(r.KEY_A, r.KEY_D);
}

const draw = (games, mode, screen) => {
  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  games.game1.draw();

  if (mode === "multi") {
    r.rlPushMatrix();
    r.rlTranslatef(screen.width / 2, 0, 0);

    games.game2.draw();

    r.rlPopMatrix();
  }

  r.EndDrawing();
}

const loop = (world) => {
  const { games, mode, screen } = world;

  while (!r.WindowShouldClose()) {
    update(games, mode);
    draw(games, mode, screen);
  }
}

const teardown = () => {
  //have to add unload texture and sound statement
  r.CloseAudioDevice();
  r.CloseWindow();
}

const main = () => {
  const world = setup();
  loop(world);
  teardown();
}

main();