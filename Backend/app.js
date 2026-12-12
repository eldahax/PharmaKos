const express = require("express");
const cors = require("cors");
require("dotenv").config();

const userRouter = require("./presentation/Routes/userRouter");
const pharmacistRouter = require("./presentation/Routes/PharmacistRouter");
const medicineRouter = require("./presentation/Routes/MedicineRouter");
const categoryRouter = require("./presentation/Routes/CategoryRouter");
const pharmacyRouter = require("./presentation/Routes/PharmacyRouter");
const branchRouter = require("./presentation/Routes/BranchRouter");
const customerRouter = require("./presentation/Routes/CustomerRouter");
const favoriteRouter = require("./presentation/Routes/FavoriteRouter");
const reportRouter = require("./presentation/Routes/ReportRouter");
const reminderRouter = require("./presentation/Routes/ReminderRouter");
const contactRouter = require("./presentation/Routes/ContactRouter");
const branchMedicineRouter = require("./presentation/Routes/BranchMedicineRouter");
const WorkScheduleRouter = require("./presentation/Routes/WorkScheduleRouter");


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
app.use("/api/pharmacies", pharmacyRouter);
app.use("/api/branches", branchRouter);
app.use("/api/customers", customerRouter);
app.use("/api/favorites", favoriteRouter);
app.use("/api/reports", reportRouter);
app.use("/api/reminders", reminderRouter);
app.use("/api/contacts", contactRouter);
app.use("/api/branch-medicines", branchMedicineRouter);
app.use("/api/work-schedules", WorkScheduleRouter);


module.exports = app;