const mongoose = require("mongoose");

const Car = mongoose.model("Car", {
  Title: { type: String, required: [true, "required"] },
  Fuel: { type: String, required: [true, "required"] },
  Engine: { type: String, required: [true, "required"] },
  Power: { type: String, required: [true, "required"] },
  Transmission: { type: String, required: [true, "required"] },
  Features: { type: String, required: [true, "required"] },
  Image: { type: String, required: [true, "required"] },
  Price: { type: String, required: [true, "required"] },
});

module.exports = Car;
