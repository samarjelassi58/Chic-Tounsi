const express = require("express");

const router = express.Router();

const chatcontroller = require("../controllers/chatcontroller");

router.post("/add", chatcontroller.addchat);
router.get("/lister", chatcontroller.listerChat);
router.delete("/:id/delete", chatcontroller.supprimerChat);
module.exports = router;
