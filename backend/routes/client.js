const express = require("express");

const router = express.Router();

const clientcontroller = require("../controllers/clientcontroller");

router.post("/register", clientcontroller.ajouterClient);
router.post("/login", clientcontroller.authentification);
router.delete("/:id/delete", clientcontroller.supprimerClient);
router.get("/lister", clientcontroller.listerClient);
router.put("/:id/update", clientcontroller.modifierClient);
module.exports = router;
