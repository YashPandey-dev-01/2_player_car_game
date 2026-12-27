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
      isWinner: false,
    };
  };

  const createHitAnimationHelper = function () {
    let now = Date.now();
    let totalSecs = 0;

    return function () {
      if (Date.now() - now < 500) {
        const opacity = (totalSecs % 5 === 0) ? 0 : 255;
        car.changeCarOpacity(opacity);
        totalSecs++;
        return;
      }

      car.changeCarOpacity(255);
      gameInfo.isCarHitObs = false;
    };
  };

  const isCollisionOccur = function (obsIdx) {
    return r.CheckCollisionRecs(obstacles.getShape(obsIdx), car.getShape())
  };

  const getCollisionInfo = function () {
    for (let obsIdx = 0; obsIdx < obstacles.getTotalObsCount(); obsIdx++) {
      if (isCollisionOccur(obsIdx)) {
        return { hasCollided: true, obsIdx };
      }
    }

    return { hasCollided: false, obsIdx: null };
  };

  const updateScore = function (dt) {
    gameInfo.timer += dt;

    if (gameInfo.timer > 1) {
      gameInfo.score += 1;
      gameInfo.timer = 0;
    }
  };

  const updateGameInfo = function (dt) {
    const collisionInfo = getCollisionInfo();

    if (collisionInfo.hasCollided) {
      gameInfo.lifes -= 1;
      gameInfo.isCarHitObs = true;
      gameInfo.state = "hitObs";
      gameInfo.hitAnimationHelper = createHitAnimationHelper();

      obstacles.deleteObs(collisionInfo.obsIdx);
      return;
    }

    if (r.IsKeyPressed(r.KEY_P)) gameInfo.state = "pause";

    updateScore(dt);
  };

  const hitObsState = function () {
    gameInfo.hitAnimationHelper();

    if (gameInfo.lifes === 0) {
      gameInfo.state = "gameOver";
      return;
    }

    if (r.IsKeyPressed(r.KEY_P)) gameInfo.state = "pause";

    if (!gameInfo.isCarHitObs) {
      gameInfo.state = "running";
    }
  };

  const gameOverState = function () {
    if (r.IsKeyPressed(r.KEY_R)) {
      background = createBg(gameDimensions, mode);
      road = createRoad(gameDimensions, mode);
      car = createCar(road);
      obstacles = createObstacles(road);
      gameInfo = getInitilalGameInfo();
    }
  };

  const runningState = function (moveLeftKey, moveRightKey) {
    const dt = r.GetFrameTime();

    background.update(dt, gameInfo);
    road.update(dt, gameInfo);
    obstacles.update(dt, gameInfo);
    car.update(dt, gameInfo, moveLeftKey, moveRightKey);

    updateGameInfo(dt);
  };

  const pauseState = function () {
    if (r.IsKeyPressed(r.KEY_P)) gameInfo.state = "running";
  };

  const drawMessage = function (heading, description, textColor, bgColor) {
    const width = r.GetScreenWidth();
    const height = r.GetScreenHeight();

    r.DrawRectangle(0, 0, width, height, bgColor);

    r.rlPushMatrix();

    r.rlLoadIdentity();
    r.DrawText(heading, 0.31 * width, 0.3 * height, 100, textColor);
    r.DrawText(description, 0.35 * width, 0.4 * height, 50, textColor);

    r.rlPopMatrix();
  };

  const drawGamePause = function () {
    if (gameInfo.state === "pause") {
      const bgColor = { r: 255, g: 255, b: 255, a: 200 };
      drawMessage("Game Paused", "Press P to continue", r.BLACK, bgColor)
    }
  };

  const drawScore = function () {
    if (mode === "multi") return;

    const scoreText = `Score: ${gameInfo.score}`;
    const fontsize = 50;
    const textSize = r.MeasureText(scoreText, fontsize);

    r.DrawRectangle(
      gameDimensions.width - textSize - 30,
      5,
      textSize + 20,
      55,
      { r: 20, g: 30, b: 45, a: 180 }
    );
    r.DrawText(scoreText, gameDimensions.width - textSize - 20, 10, fontsize, r.WHITE);
  };

  const drawLifes = function () {
    const img = livesImg[gameInfo.lifes];
    const source = { x: 0, y: 0, width: img.width, height: img.height };
    const destination = { x: 15, y: 10, width: 100, height: 50 };
    const origin = r.Vector2(0, 0);

    r.DrawRectangle(10, 5, 110, 55, { r: 20, g: 30, b: 45, a: 180 });
    r.DrawTexturePro(img, source, destination, origin, 0, r.WHITE);
  };

  let background = createBg(gameDimensions, mode);
  let road = createRoad(gameDimensions, mode);
  let car = createCar(road);
  let obstacles = createObstacles(road);

  let gameInfo = getInitilalGameInfo();

  const livesImg = [
    r.LoadTexture("./assets/0Life.png"),
    r.LoadTexture("./assets/1Life.png"),
    r.LoadTexture("./assets/2Lives.png"),
    r.LoadTexture("./assets/3Lives.png")
  ];

  return {
    update: function (moveLeftKey, moveRightKey) {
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
      car.draw();

      drawScore();
      drawLifes();

      drawGamePause();
    },

    getGameState: function () {
      return gameInfo.state;
    },

    changeGameState: function (target) {
      gameInfo.state = target;
    },

    toggleWinningStatus: function () {
      gameInfo.isWinner = !gameInfo.isWinner;
    },

    isWinner: function () {
      return gameInfo.isWinner;
    },

    getScore: function () {
      return gameInfo.score;
    }
  };
};

module.exports = {
  createGame
};