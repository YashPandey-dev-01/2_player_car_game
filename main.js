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

  const textures = {
    leftWinner: r.LoadTexture("./assets/leftPlayerWon.png"),
    rightWinner: r.LoadTexture("./assets/rightPlayerWon.png"),
    gameOverSinglePlayer: r.LoadTexture("./assets/gameOver.png")
  };
  const sound = r.LoadMusicStream("./assets/sound.mp3");

  let games;

  if (mode === "multi") {
    const gameDimensions = { ...screen, width: screen.width / 2 };
    games = { game1: createGame(gameDimensions, mode), game2: createGame(gameDimensions, mode) };
  } else {
    const gameDimensions = { ...screen };
    games = { game1: createGame(gameDimensions, mode), game2: null };
  }

  return { games, mode, screen, textures, sound };
};

const handleMultiPlayerGameOver = (world) => {
  const { games: { game1, game2 } } = world;

  if (game1.getGameState() === "gameOver" && game2.getGameState() === "gameOver") {
    return;
  }

  if (game1.getGameState() === "gameOver") {
    game2.changeGameState("gameOver");
    game2.toggleWinningStatus();
  } else if (game2.getGameState() === "gameOver") {
    game1.changeGameState("gameOver");
    game1.toggleWinningStatus();
  }
};

const update = (world) => {
  const { games: { game1, game2 }, mode, sound } = world;

  r.UpdateMusicStream(sound);

  if (mode === "multi") {
    game1.update(r.KEY_A, r.KEY_D);
    game2.update(r.KEY_LEFT, r.KEY_RIGHT);

    handleMultiPlayerGameOver(world);

    return;
  }

  game1.update(r.KEY_LEFT, r.KEY_RIGHT);
};

const drawGameOverScreen = (img, screen) => {
  const source = { x: 0, y: 0, width: img.width, height: img.height };
  const destination = { x: 0, y: 0, width: screen.width, height: screen.height };
  const origin = r.Vector2(0, 0);

  r.DrawTexturePro(img, source, destination, origin, 0, r.WHITE);
};

const drawMultiPlayerMode = (game1, game2, textures, screen) => {
  if (game1.isWinner()) {
    drawGameOverScreen(textures.leftWinner, screen);
    return;
  }

  if (game2.isWinner()) {
    drawGameOverScreen(textures.rightWinner, screen);
    return;
  }

  game1.draw();

  r.rlPushMatrix();
  r.rlTranslatef((r.GetScreenWidth() / 2) + 10, 0, 0);
  game2.draw();
  r.rlPopMatrix();
};

const drawFinalScore = (game, screen) => {
  const scoreText = `Score : ${game.getScore()}`;
  const fontsize = 50;
  const textSize = r.MeasureText(scoreText, fontsize);

  r.DrawText(scoreText, 0.56 * screen.width - textSize, 0.65 * screen.height, fontsize, r.WHITE);
};

const drawSinglePlayerMode = (game, textures, screen) => {
  game.draw();

  if (game.getGameState() === "gameOver") {
    drawGameOverScreen(textures.gameOverSinglePlayer, screen);
    drawFinalScore(game, screen);
  }
};

const draw = (world) => {
  const { games, mode, textures, screen } = world;

  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  if (mode === "multi") {
    drawMultiPlayerMode(games.game1, games.game2, textures, screen);
  } else {
    drawSinglePlayerMode(games.game1, textures, screen);
  }

  r.EndDrawing();
};

const loop = (world) => {
  while (!r.WindowShouldClose()) {
    update(world);
    draw(world);
  }
};

const teardown = () => {
  //have to add unload texture and sound statements
  r.CloseAudioDevice();
  r.CloseWindow();
};

const main = () => {
  const world = setup();
  r.PlayMusicStream(world.sound);

  loop(world);
  teardown();
};

main();