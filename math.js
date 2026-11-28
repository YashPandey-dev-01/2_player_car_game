const areRectsCollided = function (rect1, rect2) {
  const hasHorizontallyOverlapping = rect1.x2 >= rect2.x1 && rect1.x1 <= rect2.x2;
  const hasVerticallyOverlapping = rect1.y2 >= rect2.y1 && rect1.y1 <= rect2.y2;

  return hasHorizontallyOverlapping && hasVerticallyOverlapping;
}

const getRandomNumber = function (lowerBound, upperBound) {
  const randomNumberInRange = lowerBound + Math.random() * (upperBound - lowerBound);

  return Math.round(randomNumberInRange);
}

module.exports = {
  areRectsCollided,
  getRandomNumber
}