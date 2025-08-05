const mongoose = require("mongoose");

const Reservation = mongoose.model("Reservation", {
  Name: { type: String, required: [true, "required"] },
  Phone: { type: Number, required: [true, "required"] },
  Car_Title: { type: String, required: [true, "required"] },
  Pick_Up_Date: { type: String, required: [true, "required"] },
  Return_Date: { type: String, required: [true, "required"] },
  State: { type: String, required: [true, "required"] },
});

module.exports = Reservation;
