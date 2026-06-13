const Flight = require("../models/Flight");

// Add Flight
const addFlight = async (req, res) => {
  try {
    const flight = await Flight.create(req.body);
    res.status(201).json({
      message: "Flight added successfully",
      flight,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get All Flights
const getFlights = async (req, res) => {
  try {
    const flights = await Flight.find();
    res.status(200).json(flights);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  addFlight,
  getFlights,
};