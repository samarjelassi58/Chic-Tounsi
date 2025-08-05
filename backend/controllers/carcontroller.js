const Car = require("../models/car");
const multer = require("multer");

let filename = "";

const mystorage = multer.diskStorage({
  destination: "./uploads",
  filename: (req, file, redirect) => {
    let date = Date.now();
    let fl = date + "." + file.mimetype.split("/")[1];
    filename = fl;
    redirect(null, fl);
  },
});

const upload = multer({ storage: mystorage });

// Get all cars
exports.listerCar = async (req, res) => {
  try {
    const cars = await Car.find();
    res.status(200).json({ cars });
  } catch (error) {
    res.status(400).json({ error });
  }
};

// Add a new car
exports.addcar = [
  upload.single("Image"),
  async (req, res) => {
    try {
      const carObj = {
        Title: req.body.Title,
        Fuel: req.body.Fuel,
        Engine: req.body.Engine,
        Power: req.body.Power,
        Transmission: req.body.Transmission,
        Features: req.body.Features,
        Image: filename, // Access the uploaded file's filename from the variable
        Price: req.body.Price,
      };

      const car = new Car(carObj);
      const createdCar = await car.save();

      res
        .status(200)
        .json({ message: "Car added successfully", car: createdCar });
    } catch (error) {
      res.status(400).json({ error });
    }
  },
];

const fs = require("fs");
const path = require("path");

// Update a car
exports.updateCar = [
  upload.single("Image"), // Use multer middleware to handle file upload
  async (req, res) => {
    try {
      const carId = req.params.id; // Assuming you're passing the car ID in the request parameters

      // Check if the car exists
      const existingCar = await Car.findById(carId);
      if (!existingCar) {
        return res.status(404).json({ message: "Car not found" });
      }

      const updatedcar = {
        Title: req.body.Title,
        Fuel: req.body.Fuel,
        Engine: req.body.Engine,
        Power: req.body.Power,
        Transmission: req.body.Transmission,
        Features: req.body.Features,
        Price: req.body.Price,
      };

      // Check if an image is uploaded
      if (req.file) {
        // Retrieve the car's existing image filename
        const oldImageFilename = existingCar.Image;

        // Update the image filename
        const date = Date.now();
        const newFilename = date + "." + req.file.mimetype.split("/")[1];
        updatedCar.Image = newFilename;

        // Delete the old image file from the server
        const oldImagePath = path.join(
          __dirname,
          "../uploads",
          oldImageFilename
        );
        fs.unlinkSync(oldImagePath);
      }

      const updatedCar = await Car.findByIdAndUpdate(
        carId,
        updatedcar,
        { new: true } // Return the updated document
      );

      res.status(200).send(updatedCar);
    } catch (error) {
      res.status(400).json({ error });
    }
  },
];

// Delete a car
exports.deleteCar = async (req, res) => {
  try {
    const carId = req.params.id; // Assuming you're passing the car ID in the request parameters

    // Retrieve the car's image filename
    const car = await Car.findById(carId);
    const imageFilename = car.Image;

    // Delete the car from the database
    await Car.findByIdAndRemove(carId);

    // Delete the associated image file from the server
    const imagePath = path.join(__dirname, "../uploads", imageFilename);
    fs.unlinkSync(imagePath);

    res.status(200).json({ message: "Car deleted successfully" });
  } catch (error) {
    res.status(400).json({ error });
  }
};

// Get car titles
exports.getCarTitles = async (req, res) => {
  try {
    const carTitles = await Car.find().select("Title");
    const titles = carTitles.map((car) => car.Title);
    res.status(200).json({ carTitles: titles });
  } catch (error) {
    res.status(400).json({ error });
  }
};

exports.getimage = async (req, res) => {
  try {
    const cars = await Car.find(); // Retrieve all cars
    const imagePaths = cars.map((car) => {
      return `${req.protocol}://${req.get("host")}/uploads/${car.Image}`;
    });

    res.status(200).json({ imagePaths });
  } catch (error) {
    res.status(400).json({ error });
  }
};
