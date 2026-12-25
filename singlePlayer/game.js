const r = require("raylib");
const { createCar } = require("./car.js");
const { createRoad } = require("./road.js");
const { createObstacles } = require("./obstacle.js");
const { createBg } = require("./background.js");

const createGame = function (screen) {
  const hasCarHitObs = function () {
    for (let obsIdx = 0; obsIdx < obstacles.getTotalObsCount(); obsIdx++) {
      if (r.CheckCollisionRecs(obstacles.getShape(obsIdx), car.getShape())) {
        return true;
      }
    }

    return false;
  }

  const updateGameInfo = function () {
    gameInfo.timer += r.GetFrameTime();

    if (gameInfo.timer > 1) {
      gameInfo.score += 1;
      gameInfo.timer = 0;
    }

    if (r.IsKeyPressed(r.KEY_P)) gameInfo.state = "pause";
    if (hasCarHitObs()) gameInfo.state = "hitObs";
  }

  const hitObsState = function () {
    gameInfo.lifes -= 1
    //check why it is not working
    console.log(gameInfo, gameInfo.lifes)

    if (gameInfo.lifes === 0) {
      gameInfo.state = "gameOver";
      return;
    }

    gameInfo.state = "running";
  }

  const gameOverState = function () {
    // console.log("hi");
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

  const sound = r.LoadMusicStream("./assets/sound.mp3");

  const road = createRoad(screen);
  const car = createCar(road);
  const obstacles = createObstacles(road);
  const background = createBg(screen);

  const gameInfo = { timer: 0, score: 1, speedIncreasePoint: 10, state: "running", lifes: 3 };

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

      r.EndDrawing();
    }
  }
}

module.exports = {
  createGame
}