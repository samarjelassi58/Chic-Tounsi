const mongoose = require("mongoose");

const Client = mongoose.model("Client", {
  FirstName: { type: String, required: [true, "required"] },
  LastName: { type: String, required: [true, "required"] },
  Phone: { type: Number, required: [true, "required"] },
  Email: { type: String, required: [true, "required"] },
  Password: { type: String, required: [true, "required"] },
});

module.exports = Client;
