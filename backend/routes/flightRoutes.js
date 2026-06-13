const express = require("express");
const router = express.Router();

const {
  addFlight,
  getFlights,
} = require("../controllers/flightController");

router.post("/", addFlight);
router.get("/", getFlights);

module.exports = router;