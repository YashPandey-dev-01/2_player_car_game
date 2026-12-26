const r = require("raylib");
const { createCar } = require("./car.js");
const { createRoad } = require("./road.js");
const { createObstacles } = require("./obstacle.js");
const { createBg } = require("./background.js");

const createGame = function (screen) {
  const getInitilalGameInfo = function () {
    return { timer: 0, score: 1, speedIncreasePoint: 10, state: "running", lifes: 3 };
  }

  const isCollisionOccur = function (obsIdx) {
    return r.CheckCollisionRecs(obstacles.getShape(obsIdx), car.getShape())
  }

  const getCollisionInfo = function () {
    for (let obsIdx = 0; obsIdx < obstacles.getTotalObsCount(); obsIdx++) {
      if (isCollisionOccur(obsIdx) && (!obstacles.isAlreadyCollided(obsIdx))) {
        return { hasCollided: true, obsIdx };
      }
    }

    return { hasCollided: false, obsIdx: null };
  }

  const updateGameInfo = function () {
    const collisionInfo = getCollisionInfo();

    if (collisionInfo.hasCollided) {
      obstacles.toggleCollisionStatus(collisionInfo.obsIdx);
      gameInfo.state = "hitObs";
    }

    if (r.IsKeyPressed(r.KEY_P)) gameInfo.state = "pause";

    gameInfo.timer += r.GetFrameTime();

    if (gameInfo.timer > 1) {
      gameInfo.score += 1;
      gameInfo.timer = 0;
    }
  }

  const hitObsState = function () {
    gameInfo.lifes -= 1

    if (gameInfo.lifes === 0) {
      gameInfo.state = "gameOver";
      return;
    }

    gameInfo.state = "running";
  }

  const gameOverState = function () {
    if (r.IsKeyPressed(r.KEY_R)) {
      road = createRoad(screen);
      car = createCar(road);
      obstacles = createObstacles(road);
      gameInfo = getInitilalGameInfo();

      gameInfo.state = "running";
    }
  }

  const runningState = function (moveLeftKey, moveRightKey) {
    const dt = r.GetFrameTime();

    background.update(dt, gameInfo, "single");
    road.update(dt, gameInfo);
    obstacles.update(dt, gameInfo);
    car.update(dt, gameInfo, moveLeftKey, moveRightKey);

    updateGameInfo();
  }

  const pauseState = function () {
    if (r.IsKeyPressed(r.KEY_P)) gameInfo.state = "running";
  }

  const drawGamePause = function () {
    if (gameInfo.state === "pause") {
      r.DrawRectangle(0, 0, gameDimensions.width, gameDimensions.height, { r: 255, g: 255, b: 255, a: 200 });
      r.DrawText("Game Paused", 0.31 * gameDimensions.width, 0.3 * gameDimensions.height, 100, r.BLACK);
      r.DrawText("Press P to continue", 0.35 * gameDimensions.width, 0.4 * gameDimensions.height, 50, r.BLACK);
    }
  }

  const drawGameOver = function () {
    if (gameInfo.state === "gameOver") {
      //have to extract in function
      r.DrawRectangle(0, 0, gameDimensions.width, gameDimensions.height, r.BLACK);
      r.DrawText("  Game Over", 0.31 * gameDimensions.width, 0.3 * gameDimensions.height, 100, r.DARKGRAY);
      r.DrawText(" Press R to restart", 0.35 * gameDimensions.width, 0.4 * gameDimensions.height, 50, r.DARKGRAY);
    }
  }

  const sound = r.LoadMusicStream("./assets/sound.mp3");

  let road = createRoad(screen);
  let car = createCar(road);
  let obstacles = createObstacles(road);
  const background = createBg(screen);

  const gameDimensions = screen//trigger
  let gameInfo = getInitilalGameInfo();

  r.PlayMusicStream(sound);

  return {
    update: function (moveLeftKey, moveRightKey) {
      r.UpdateMusicStream(sound);

      switch (gameInfo.state) {
        case "running":
          runningState(moveLeftKey, moveRightKey);
          break;
        case "pause":
          pauseState();
          break;
        case "hitObs":
          hitObsState();
          break;
        case "gameOver":
          gameOverState();
          break;
      }
    },

    draw: function () {
      r.BeginDrawing();
      r.ClearBackground(r.BLACK);

      background.draw();
      road.draw();
      obstacles.draw();
      car.draw();
      drawGamePause();
      drawGameOver();

      r.EndDrawing();
    }
  }
}

module.exports = {
  createGame
}