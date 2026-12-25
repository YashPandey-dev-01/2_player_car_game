const r = require("raylib");
const { createGame } = require("./game.js");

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

  return createGame(screen);
}

const loop = (game) => {
  while (!r.WindowShouldClose()) {
    game.update(r.KEY_LEFT, r.KEY_RIGHT);
    game.draw();
  }
}

const teardown = () => {
  //have to add unload texture and sound statement
  r.CloseAudioDevice();
  r.CloseWindow();
}

const main = () => {
  const game = setup();
  loop(game);
  teardown();
}

main();