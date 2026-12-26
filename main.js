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

  const mode = process.argv.at(-1);
  let games;

  if (mode === "multi") {
    const gameDimensions = { ...screen, width: screen.width / 2 };
    games = { game1: createGame(gameDimensions, mode), game2: createGame(gameDimensions, mode) };
  } else {
    const gameDimensions = { ...screen };
    games = { game1: createGame(gameDimensions, mode), game2: null };
  }

  return { games, mode, screen };
}

const handleMultiPlayerGameOver = (games) => {
  if (games.game1.getGameState() === "gameOver") games.game2.changeGameState("gameOver");
  if (games.game2.getGameState() === "gameOver") games.game1.changeGameState("gameOver");
}

const update = (games, mode) => {
  if (mode === "multi") {
    games.game1.update(r.KEY_A, r.KEY_D);
    games.game2.update(r.KEY_LEFT, r.KEY_RIGHT);
    handleMultiPlayerGameOver(games);
    return;
  }

  games.game1.update(r.KEY_LEFT, r.KEY_RIGHT);
}

const draw = (games, mode, screen) => {
  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  games.game1.draw();

  if (mode === "multi") {
    r.rlPushMatrix();
    r.rlTranslatef((screen.width / 2) + 10, 0, 0);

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