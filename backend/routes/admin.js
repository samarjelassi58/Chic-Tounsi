const express = require("express");

const router = express.Router();

const admincontroller = require("../controllers/admincontroller");

router.post("/register", admincontroller.ajouterAdmin);
router.post("/login", admincontroller.login);

module.exports = router;
