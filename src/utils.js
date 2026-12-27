const isSpeedIncrementPoint = (score, speedIncreasePoint) => {
  return Number.isInteger(score / speedIncreasePoint);
};

const isMaxSpeed = (speed, speedThreshold) => {
  speedThreshold <= speed;
};

const findSpeed = (dt, { score, speedIncreasePoint }, speed, speedThreshold) => {
  return isSpeedIncrementPoint(score, speedIncreasePoint) &&
    !isMaxSpeed(speed, speedThreshold)
    ? speed + 1 * dt
    : speed;
};

module.exports = {
  findSpeed
};