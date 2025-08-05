const Admin = require("../models/admin");

//cryptagede Password
const bcrypt = require("bcrypt");

const jwt = require("jsonwebtoken");

exports.ajouterAdmin = async (req, res) => {
  try {
    const data = req.body;
    const ad = new Admin(data);

    const hashedPassword = await bcrypt.hashSync(data.Password, 10);
    ad.Password = hashedPassword;

    ad.save()
      .then((savedAdmin) => {
        res.status(200).send(savedAdmin);
      })
      .catch((err) => {
        res.status(400).send(err);
      });
  } catch (error) {
    res.status(500).send(error);
  }
};

// admin login authentication
exports.login = async (req, res) => {
  try {
    const { Email, Password } = req.body;

    const admin = await Admin.findOne({ Email });

    if (!admin) {
      return res.status(404).json({ error: "Admin not found" });
    }

    const passwordMatch = await bcrypt.compareSync(Password, admin.Password);

    if (!passwordMatch) {
      return res.status(401).json({ error: "Invalid password" });
    }

    const token = jwt.sign({ adminId: admin._id }, "your_secret_key");

    res.status(200).json({ token });
  } catch (error) {
    res.status(500).send(error);
  }
};
{
  /*
// Admin logout
exports.logout = async (req, res) => {
  try {
    // Retrieve the token from the request headers or cookies, depending on your implementation
    const token = req.headers.authorization;

    // Check if the token exists
    if (!token) {
      return res.status(401).send("No token provided");
    }

    // Invalidate the token or remove it from the client-side (e.g., remove it from the local storage or cookies)
    // You can add additional logic here based on your authentication strategy and token management

    res.status(200).send("Logged out successfully");
  } catch (error) {
    res.status(500).send(error);
  }
};
*/
}
