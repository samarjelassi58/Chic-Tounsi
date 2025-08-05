const Reservation = require("../models/reservation");

//tache lister reservations
exports.listerReservation = (req, res) => {
  Reservation.find({})
    .exec()
    .then((reservationList) => {
      if (reservationList) {
        return res.status(200).json({ reservationList });
      }
    })
    .catch((error) => {
      return res.status(400).json({ error });
    });
};

// ajouter une reservation
exports.addreservation = async (req, res) => {
  try {
    const data = req.body;
    const chat = new Reservation(data);

    chat.save().then((savedReservation) => {
      res.status(200).send(savedReservation);
    });
  } catch (error) {
    res.status(400).send(error);
  }
};

//supprimer reservation

exports.supprimerReservation = async (req, res) => {
  try {
    const param = req.params.id;
    console.log(param);
    const deletedReservation = await Reservation.findByIdAndDelete(
      param
    ).exec();
    if (deletedReservation) {
      return res
        .status(200)
        .json({ message: "reservation supprimé avec succès" });
    } else {
      return res.status(404).json({ message: "reservation introuvable" });
    }
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};

//modifier reservation
exports.modiferReservation = async (req, res) => {
  try {
    const param = req.params.id;
    const modifierObj = {
      FirstName: req.body.FirstName,
      LastName: req.body.LastName,
      Phone: req.body.Phone,
      Email: req.body.Email,
      car_title: req.body.car_title,
    };

    const updatedReservation = await Reservation.findByIdAndUpdate(
      param,
      modifierObj
    ).exec();
    if (updatedReservation) {
      return res
        .status(200)
        .json({ message: "reservation modifié avec succès" });
    } else {
      return res.status(404).json({ message: "reservation introuvable" });
    }
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};

exports.updataState = async (req, res) => {
  const { id } = req.params;
  const { state } = req.body;

  console.log("id:", id);
  console.log("state:", state);

  try {
    const reservation = await Reservation.findById(id);

    console.log("reservation:", reservation);

    if (!reservation) {
      return res.status(404).json({ error: "Reservation not found" });
    }

    reservation.State = state;

    await reservation.save();

    res.json({ message: "Reservation state updated successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to update reservation state" });
  }
};
