const areRectsCollided = function (rect1, rect2) {
  const hasHorizontallyOverlapping =
    rect1.x + rect1.width >= rect2.x && rect1.x <= rect2.x + rect2.width;

  const hasVerticallyOverlapping =
    rect1.y + rect1.height >= rect2.y && rect1.y <= rect2.y + rect2.height;

  return hasHorizontallyOverlapping && hasVerticallyOverlapping;
};

const getRandomNumber = function (lowerBound, upperBound) {
  const randomNumberInRange =
    lowerBound + Math.random() * (upperBound - lowerBound);

  return Math.round(randomNumberInRange);
};

module.exports = {
  areRectsCollided,
  getRandomNumber
};
