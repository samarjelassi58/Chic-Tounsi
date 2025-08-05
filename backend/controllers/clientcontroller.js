const Client = require("../models/client");

//cryptagede Password
const bcrypt = require("bcrypt");



const jwt = require("jsonwebtoken");

// ajouter un client
exports.ajouterClient = async (req, res) => {
  try {
    const data = req.body;
    const cli = new Client(data);

    const hashedPassword = await bcrypt.hashSync(data.Password, 10);
    cli.Password = hashedPassword;

    cli
      .save()
      .then((savedClient) => {
        res.status(200).send(savedClient);
      })
      .catch((err) => {
        res.status(400).send(err);
      });
  } catch (error) {
    res.status(500).send(error);
  }
};

//modifer client
exports.modifierClient = async (req, res) => {
  try {
    const clientId = req.params.id;
    const updatedData = req.body;

    if (updatedData.Password) {
      const hashedPassword = await bcrypt.hash(updatedData.Password, 10);
      updatedData.Password = hashedPassword;
    }

    const updatedClient = await Client.findByIdAndUpdate(
      clientId,
      updatedData,
      {
        new: true,
      }
    );

    if (!updatedClient) {
      return res.status(404).send("Client introuvable");
    }

    res.status(200).send(updatedClient);
  } catch (error) {
    res.status(500).send(error);
  }
};

//supprimer client

exports.supprimerClient = async (req, res) => {
  try {
    const param = req.params.id;
    console.log(param);
    const deletedClient = await Client.findByIdAndDelete(param).exec();
    if (deletedClient) {
      return res.status(200).json({ message: "Client supprimé avec succès" });
    } else {
      return res.status(404).json({ message: "Client introuvable" });
    }
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};

// lister Client
exports.listerClient = (req, res) => {
  Client.find({})
    .exec()
    .then((clientList) => {
      if (clientList) {
        return res.status(200).json({ clientList });
      }
    })
    .catch((error) => {
      return res.status(400).json({ error });
    });
};

// Client login authentification
exports.authentification = async (req, res) => {
  try {
    const data = req.body;
    const client = await Client.findOne({ Email: data.Email });
    if (!client) {
      res.status(404).send("Email or Password invalid");
    } else {
      const validpass = bcrypt.compareSync(data.Password, client.Password);
      if (!validpass) {
        res.status(401).send("Email or Password invalid");
      } else {
        payload = {
          _id: client._id,
          Email: client.Email,
          firstName: client.firstName,
          lastName: client.lastName,
        };
        const token = jwt.sign(payload, "1234567");
        res.status(200).send({ mytoken: token });
      }
    }
  } catch (error) {
    res.status(500).send(error);
  }
};
