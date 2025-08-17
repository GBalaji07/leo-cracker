// server.js
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const sendMail = require("./utils/sendEmail");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Checkout API
app.post("/checkout", (req, res) => {
  const { name, mobile, email, address, district, items, total } = req.body;

  if (!name || !mobile || !email || !address || !district || !items || !total) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  sendMail({
    name,
    mobile,
    email,
    address,
    district,
    total,
    items: items
      .map((item) => `${item.name} (x${item.quantity}) - ₹${item.price * item.quantity}`)
      .join("\n"),
  });

  res.json({ message: "Order placed successfully! Email sent." });
});


app.listen(5000, () => console.log("Server running on port 5000"));
