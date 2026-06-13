const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoutes");
const flightRoutes  = require("./routes/flightRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
dotenv.config();

connectDB();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/users",userRoutes);
app.use("/api/flights",flightRoutes);
app.use("/api/bookings",bookingRoutes);

app.get("/", (req, res) => {
  res.send("Travel In Air API Running");
});

const PORT = process.env.PORT||5000;
app.listen(PORT ,() => {
  console.log("Server running on port 5000");
});