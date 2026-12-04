const express = require("express");
const cors = require("cors");
require("dotenv").config();

const userRouter = require("./presentation/Routes/userRouter");
const pharmacistRouter = require("./presentation/Routes/PharmacistRouter");
const medicineRouter = require("./presentation/Routes/MedicineRouter");
const categoryRouter = require("./presentation/Routes/CategoryRouter");

const app = express();

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use(express.json());
app.use("/api/users", userRouter);
app.use("/api/pharmacists", pharmacistRouter);
app.use("/api/medicines", medicineRouter);
app.use("/api/categories", categoryRouter);

module.exports = app;