const express = require("express");

const router = express.Router();

const reservationcontroller = require("../controllers/reservationcontroller");

router.post("/add", reservationcontroller.addreservation);
router.post("/:id/update", reservationcontroller.modiferReservation);
router.get("/:id/delete", reservationcontroller.supprimerReservation);
router.get("/lister", reservationcontroller.listerReservation);
router.put("/:id/updateState", reservationcontroller.updataState);
module.exports = router;
