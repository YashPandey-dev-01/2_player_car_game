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

const handleMultiPlayerGameOver = (world) => {
  const { games } = world;
  if (games.game1.getGameState() === "gameOver" && games.game2.getGameState() === "gameOver") {
    return;
  }

  if (games.game1.getGameState() === "gameOver") {
    games.game2.changeGameState("gameOver");
    games.game2.toggleWinningStatus();
  }
  else if (games.game2.getGameState() === "gameOver") {
    games.game1.changeGameState("gameOver");
    games.game1.toggleWinningStatus();
  }
}

const update = (world) => {
  const { games, mode } = world;

  if (mode === "multi") {
    games.game1.update(r.KEY_A, r.KEY_D);
    games.game2.update(r.KEY_LEFT, r.KEY_RIGHT);
    handleMultiPlayerGameOver(world);
    return;
  }

  games.game1.update(r.KEY_LEFT, r.KEY_RIGHT);
}

const draw = (world) => {
  const { games, mode, screen } = world;

  r.BeginDrawing();
  r.ClearBackground(r.BLACK);
  games.game1.draw();
  if (mode === "single" && games.game1.getGameState() === "gameOver") {
    const img = r.LoadTexture("./assets/gameOver.png");
    const source = { x: 0, y: 0, width: img.width, height: img.height };
    const destination = { x: 0, y: 0, width: screen.width, height: screen.height };
    const origin = r.Vector2(0, 0);
    r.DrawTexturePro(img, source, destination, origin, 0, r.WHITE);


    const scoreStr = `Score: ${games.game1.getScore()}`
    const fontsize = 50
    const test = r.MeasureText(scoreStr, fontsize)//change name


    r.DrawText(scoreStr, 0.56 * screen.width - test, 0.65 * screen.height, fontsize, r.WHITE)



  }


  if (mode === "multi") {
    r.rlPushMatrix();
    r.rlTranslatef((screen.width / 2) + 10, 0, 0);

    games.game2.draw();

    r.rlPopMatrix();

    if (games.game1.isWinner()) {
      const img = r.LoadTexture("./assets/leftPlayerWon.png");
      const source = { x: 0, y: 0, width: img.width, height: img.height };
      const destination = { x: 0, y: 0, width: screen.width, height: screen.height };
      const origin = r.Vector2(0, 0);
      r.DrawTexturePro(img, source, destination, origin, 0, r.WHITE);
    }
    if (games.game2.isWinner()) {
      const img = r.LoadTexture("./assets/rightPlayerWon.png");
      const source = { x: 0, y: 0, width: img.width, height: img.height };
      const destination = { x: 0, y: 0, width: screen.width, height: screen.height };
      const origin = r.Vector2(0, 0);
      r.DrawTexturePro(img, source, destination, origin, 0, r.WHITE);
    }
  }

  r.EndDrawing();
}

const loop = (world) => {
  while (!r.WindowShouldClose()) {
    update(world);
    draw(world);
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