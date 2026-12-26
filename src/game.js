const r = require("raylib");
const { createCar } = require("./car.js");
const { createRoad } = require("./road.js");
const { createObstacles } = require("./obstacle.js");
const { createBg } = require("./background.js");

const createGame = function (gameDimensions, mode) {
  const getInitilalGameInfo = function () {
    return {
      timer: 0,
      score: 1,
      speedIncreasePoint: 10,
      state: "running",
      lifes: 3,
      isCarHitObs: false,
    };
  }

  const isCollisionOccur = function (obsIdx) {
    return r.CheckCollisionRecs(obstacles.getShape(obsIdx), car.getShape())
  }

  const getCollisionInfo = function () {
    for (let obsIdx = 0; obsIdx < obstacles.getTotalObsCount(); obsIdx++) {
      if (isCollisionOccur(obsIdx)) {
        return { hasCollided: true, obsIdx };
      }
    }

    return { hasCollided: false, obsIdx: null };
  }

  const updateGameInfo = function () {
    const collisionInfo = getCollisionInfo();

    if (collisionInfo.hasCollided) {
      gameInfo.lifes -= 1
      obstacles.deleteObs(collisionInfo.obsIdx);
      gameInfo.isCarHitObs = true;
      gameInfo.state = "hitObs";
      return;
    }

    if (r.IsKeyPressed(r.KEY_P)) gameInfo.state = "pause";

    gameInfo.timer += r.GetFrameTime();

    if (gameInfo.timer > 1) {
      gameInfo.score += 1;
      gameInfo.timer = 0;
    }
  }

  const hitObsState = function () {
    if (gameInfo.lifes === 0) {
      gameInfo.state = "gameOver";
      return;
    }

    if (!gameInfo.isCarHitObs) {
      gameInfo.state = "running";
    }
  }

  const gameOverState = function () {
    if (r.IsKeyPressed(r.KEY_R)) {
      road = createRoad(gameDimensions, mode);
      car = createCar(road);
      obstacles = createObstacles(road);
      gameInfo = getInitilalGameInfo();

      gameInfo.state = "running";
    }
  }

  const runningState = function (moveLeftKey, moveRightKey) {
    const dt = r.GetFrameTime();

    background.update(dt, gameInfo);
    road.update(dt, gameInfo);
    obstacles.update(dt, gameInfo);
    car.update(dt, gameInfo, moveLeftKey, moveRightKey);

    updateGameInfo();
  }

  const pauseState = function () {
    if (r.IsKeyPressed(r.KEY_P)) gameInfo.state = "running";
  }

  const drawMessage = function (heading, description, textColor, bgColor) {
    const width = r.GetScreenWidth();
    const height = r.GetScreenHeight();

    r.DrawRectangle(0, 0, width, height, bgColor);

    r.rlPushMatrix();

    r.rlLoadIdentity();
    r.DrawText(heading, 0.31 * width, 0.3 * height, 100, textColor);
    r.DrawText(description, 0.35 * width, 0.4 * height, 50, textColor);

    r.rlPopMatrix();
  }

  const drawGamePause = function () {
    if (gameInfo.state === "pause") {
      const bgColor = { r: 255, g: 255, b: 255, a: 200 };
      drawMessage("Game Paused", "Press P to continue", r.BLACK, bgColor)
    }
  }

  const drawGameOver = function () {
    if (gameInfo.state === "gameOver") {
      drawMessage("  Game Over", " Press R to restart", r.DARKGRAY, r.BLACK);
    }
  }
  //change function name
  let now = Date.now();
  let i = 0;
  const animateCarHittingObs = function () {
    if (gameInfo.isCarHitObs && (Date.now() - now < 500)) {
      if (i % 5 !== 0) {
        car.changeCarOpacity(255);
      } else {
        car.changeCarOpacity(0);
      }
      i++;

      return;
    }
    car.changeCarOpacity(255);
    gameInfo.isCarHitObs = false;
    i = 0;
    now = Date.now();
  }

  const sound = r.LoadMusicStream("./assets/sound.mp3");

  let road = createRoad(gameDimensions, mode);
  let car = createCar(road);
  let obstacles = createObstacles(road);
  const background = createBg(gameDimensions, mode);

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
      background.draw();
      road.draw();
      obstacles.draw();
      animateCarHittingObs();
      car.draw();
      drawGamePause();
      drawGameOver();
    },

    getGameState: function () {
      return gameInfo.state;
    },

    changeGameState: function (target) {
      gameInfo.state = target;
    }
  }
}

module.exports = {
  createGame
}