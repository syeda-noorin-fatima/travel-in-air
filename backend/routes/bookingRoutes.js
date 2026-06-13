const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  bookFlight,
  getMyBookings,
  cancelBooking,
} = require("../controllers/bookingController");

router.post("/", protect, bookFlight);
router.get("/", protect, getMyBookings);
router.delete("/:id", protect, cancelBooking);

module.exports = router;