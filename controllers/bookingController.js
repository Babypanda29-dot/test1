const fs = require("fs");
const path = require("path");

const dataPath = path.join(__dirname, "..", "data", "bookings.json");

function readBookings() {
  if (!fs.existsSync(dataPath)) {
    fs.writeFileSync(dataPath, "[]");
  }

  try {
    return JSON.parse(fs.readFileSync(dataPath, "utf8"));
  } catch (error) {
    return [];
  }
}

function writeBookings(bookings) {
  fs.writeFileSync(dataPath, JSON.stringify(bookings, null, 2));
}

exports.createBooking = (req, res) => {
  const { name, email, phone, guests, date, time, occasion, message } = req.body;

  if (!name || !email || !phone || !guests || !date || !time) {
    return res.status(400).json({ message: "Please fill all required booking fields." });
  }

  const bookings = readBookings();

  const booking = {
    id: Date.now().toString(),
    name,
    email,
    phone,
    guests,
    date,
    time,
    occasion: occasion || "Dining",
    message: message || "",
    status: "Confirmed",
    createdAt: new Date().toISOString()
  };

  bookings.push(booking);
  writeBookings(bookings);

  res.status(201).json({
    message: "Booking Confirmed! We look forward to welcoming you.",
    booking
  });
};

exports.getBookings = (req, res) => {
  const bookings = readBookings();
  res.json(bookings);
};
