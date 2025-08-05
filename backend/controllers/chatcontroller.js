const Chat = require("../models/chat");

// add a new chat
exports.addchat = async (req, res) => {
  try {
    const data = req.body;
    const chat = new Chat(data);

    chat.save().then((savedChat) => {
      res.status(200).send(savedChat);
    });
  } catch (error) {
    res.status(400).send(error);
  }
};

//tache lister chat
exports.listerChat = (req, res) => {
  Chat.find({})
    .exec()
    .then((chatList) => {
      if (chatList) {
        return res.status(200).json({ chatList });
      }
    })
    .catch((error) => {
      return res.status(400).json({ error });
    });
};

//supprimer chat

exports.supprimerChat = async (req, res) => {
  try {
    const param = req.params.id;
    console.log(param);
    const deletedChat = await Chat.findByIdAndDelete(param).exec();
    if (deletedChat) {
      return res.status(200).json({ message: "chat supprimé avec succès" });
    } else {
      return res.status(404).json({ message: "chat introuvable" });
    }
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};
