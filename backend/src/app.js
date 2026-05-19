const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();
const morgan = require("morgan");

const app = express();
//const PORT = process.env.PORT || 5000;

app.use(express.static("public"));
app.use(morgan("dev"));
app.use(cors({ origin: "*" }));
app.use(express.json());

app.use("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});
module.exports = app;
