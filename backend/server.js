const express = require("express");
require("dotenv").config(); 
require("./config/connect"); 
const cors = require("cors");
const path = require("path");

// Initialiser l'application
const app = express();
const port = process.env.PORT || 3000; 

// Middleware pour servir les fichiers statiques
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Middleware global
app.use(express.json());
app.use(cors());

// Routes
const adminRoute = require("./routes/admin");
app.use("/admin", adminRoute);

const clientRoute = require("./routes/client");
app.use("/client", clientRoute);

const chatRouter = require("./routes/chat");
app.use("/chat", chatRouter);

const reservationRouter = require("./routes/reservation");
app.use("/reservation", reservationRouter);

const carRoute = require("./routes/car");
app.use("/car", carRoute);

// Middleware de gestion des erreurs
const errorHandler = require("./middleware/errorHandler");
app.use(errorHandler); // Capturer les erreurs non gérées

// Lancer le serveur
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
