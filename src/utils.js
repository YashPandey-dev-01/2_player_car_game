const isSpeedIncrementPoint = (score, speedIncreasePoint) => {
  return Number.isInteger(score / speedIncreasePoint);
};

const isMaxSpeed = function (speed, speedThreshold) {
  speedThreshold <= speed;
};

const findSpeed = function (dt, { score, speedIncreasePoint }, speed, speedThreshold) {
  return isSpeedIncrementPoint(score, speedIncreasePoint) &&
    !isMaxSpeed(speed, speedThreshold)
    ? speed + 1 * dt
    : speed;
};

module.exports = {
  findSpeed
};