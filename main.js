const r = require("raylib");
const c = require("./config.js")

const setup = function () {
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(c.screen.width, c.screen.height, "2 Player Car Game");
  r.SetTargetFPS(c.screen.fps);
}

const initializeGame = function () {
  console.log("hello");
}

const draw = function () {
  r.BeginDrawing();
  r.ClearBackground(c.colorPalette.background);

  r.DrawRectangle(377, 488, 99, 99, r.RED);

  r.EndDrawing();
}

const loop = function () {
  while (!r.WindowShouldClose()) {
    // update();
    draw();
  }
}

const tearDown = function () {
  r.CloseWindow();
}

const main = function () {
  setup();
  initializeGame();
  loop();
  tearDown();
}

main();