const r = require("raylib");

const create = (carConfig) => {
  return { ...carConfig };
}

const isCarInsideLeftEdge = (carX, roadX) => {
  return carX > roadX;
}

const isCarInsideRightEdge = (carX, carWidth, roadX, roadWidth) => {
  return carX + carWidth < roadX + roadWidth;
}

const update = (car, road) => {
  if (r.IsKeyDown(car.moveLeftKey) && isCarInsideLeftEdge(car.x, road.x)) {
    car.x -= car.movementSpeed;
  }

  if (r.IsKeyDown(car.moveRightKey) && isCarInsideRightEdge(car.x, car.width, road.x, road.width)) {
    car.x += car.movementSpeed;
  }

  return car;
}

const draw = (car, texture) => {
  const source = { x: 0, y: 0, width: texture.width, height: texture.height };
  const destination = { x: car.x, y: car.y, width: car.width, height: car.height };
  const origin = r.Vector2(0, 0);

  r.DrawTexturePro(texture, source, destination, origin, 0, car.color);
}

module.exports = {
  create,
  draw,
  update
}