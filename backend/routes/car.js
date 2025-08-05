const express = require("express");

const router = express.Router();

const carcontroller = require("../controllers/carcontroller");

router.post("/add", carcontroller.addcar);
router.get("/lister", carcontroller.listerCar);
router.put("/:id/update", carcontroller.updateCar);
router.delete("/:id/delete", carcontroller.deleteCar);
router.get("/titles", carcontroller.getCarTitles);
router.get("/image", carcontroller.getimage);
module.exports = router;
