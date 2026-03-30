// server.js
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const { errorHandler } = require("./middleware/errorMiddleware");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use(errorHandler);

app.use("/api/auth", require("./routes/auth.routes"));

app.listen(5000, () => console.log("Server running"));