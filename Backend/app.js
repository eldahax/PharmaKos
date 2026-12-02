const express = require("express");
const cors = require("cors");
require("dotenv").config();

const userRouter = require("./presentation/Routes/userRouter");
const pharmacistRouter = require("./presentation/Routes/PharmacistRouter");


const app = express();

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use(express.json());
app.use("/api/users", userRouter);
app.use("/api/pharmacists", pharmacistRouter);


module.exports = app;