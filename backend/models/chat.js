const mongoose = require("mongoose");

const Chat = mongoose.model("Chat", {
  Name: { type: String, required: [true, "required"] },
  Email: { type: String, required: [true, "required"] },
  Message: { type: String, required: [true, "required"] },
});

module.exports = Chat;
