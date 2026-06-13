const Booking = require("../models/Booking");

// Book a flight
const bookFlight = async (req, res) => {
  try {
    const booking = await Booking.create({
      user: req.user.id,
      flight: req.body.flight,
      seats: req.body.seats,
    });

    res.status(201).json({
      message: "Flight booked successfully",
      booking,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get my bookings
const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id })
      .populate("flight");

    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Cancel booking
const cancelBooking = async (req, res) => {
  try {
    await Booking.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Booking cancelled successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  bookFlight,
  getMyBookings,
  cancelBooking,
};