const r = require("raylib");

const create = function (carConfig, color) {
  return { ...carConfig, color };
}

const updateCar1 = function (car, road) {
  if (r.IsKeyDown(r.KEY_A) && car.x > road.x) {
    car.x -= car.movementSpeed;
  }

  if (r.IsKeyDown(r.KEY_D) && car.x + car.width < road.x + road.width) {
    car.x += car.movementSpeed;
  }

  return car;
}

const updateCar2 = function (car, road) {
  if (r.IsKeyDown(r.KEY_LEFT) && car.x > road.x) {
    car.x -= car.movementSpeed;
  }

  if (r.IsKeyDown(r.KEY_RIGHT) && car.x + car.width < road.x + road.width) {
    car.x += car.movementSpeed;
  }

  return car;
}

const draw = function (car) {
  r.DrawRectangle(car.x, car.y, car.width, car.height, car.color);
}

module.exports = {
  create,
  draw,
  updateCar1,
  updateCar2
}