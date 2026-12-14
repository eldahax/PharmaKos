import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import ProtectedRoute from "./Components/ProtectedRoute";
import PersonalProfile from "./Pages/Profile";
import Login from "./Pages/Login";
import Register from "./Pages/Signup";
import PharmacyLogin from "./Pages/PharmacyLogin";
import PharmacyRegister from "./Pages/PharmacySignup";
import Landing from "./Pages/landingPage";
import Contact from "./Pages/Contact";
import About from "./Pages/About";
import Home from "./Pages/Home";
import UserTable from "./Pages/Users";
import AddPharmacist from "./Pages/addPharmacist";
import CustomerTable from "./Pages/Customers";
import PharmacistTable from "./Pages/Pharmacists";
import CategoryTable from "./Pages/CategoryTable";
import MedicineTable from "./Pages/MedicineTable";
import PharmacyTable from "./Pages/PharmacyTable";
import BranchTable from "./Pages/BranchTable";
import FavoriteTable from "./Pages/FavoriteTable";
import ReportTable from "./Pages/ReportTable";
import ReminderTable from "./Pages/ReminderTable";
import ContactTable from "./Pages/ContactTable";
import PharmacyFront from "./Pages/PharmaciesFront";
import Medicines from "./Pages/Medicines";
import BranchMedicineTable from "./Pages/Branch-Medicine";
import WorkScheduleTable from "./Pages/WorkScheduleTable"

function App() {
    return (
        <BrowserRouter>
            <Routes>

                <Route path="/" element={<Landing />} />
                <Route path="/reminders" element={<ReminderTable />} />

                <Route path="/landing" element={<Navigate to="/" replace />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/pharmacy-login" element={<PharmacyLogin />} />
                <Route path="/pharmacy-register" element={<PharmacyRegister />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/about" element={<About />} />
                <Route path="/pharmacies-front" element={<PharmacyFront />} />
                <Route path="/medicines-" element={<Medicines />} />
                <Route path="/profile" element={<PersonalProfile />} />

                <Route element={
                    <ProtectedRoute allowedRoles={[
                        "admin",
                        "pharmacy",
                        "pharmacist",
                        "customer"
                    ]} />
                }>
                    <Route path="/home" element={<Home />} />
                    <Route path="/categories" element={<CategoryTable />} />
                    <Route path="/medicines" element={<MedicineTable />} />
                </Route>

                <Route element={
                    <ProtectedRoute allowedRoles={["admin"]} />
                }>
                    <Route path="/users" element={<UserTable />} />
                    <Route path="/customers" element={<CustomerTable />} />
                  
                    <Route path="/reminders" element={<ReminderTable />} />
                    <Route path="/contacts" element={<ContactTable />} />
                    <Route path="/pharmacies" element={<PharmacyTable />} />
                </Route>

                <Route element={
                    <ProtectedRoute allowedRoles={["admin", "pharmacy"]} />
                }>
                    <Route path="/add" element={<AddPharmacist />} />
                    <Route path="/pharmacists" element={<PharmacistTable />} />
                    <Route path="/branches" element={<BranchTable />} />
                     <Route path="/workschedule" element={<WorkScheduleTable />} />
                 <Route path="/branchMedicine" element={<BranchMedicineTable />} />

                </Route>

                <Route element={
                    <ProtectedRoute allowedRoles={["customer","admin"]} />
                }>
                    <Route path="/favorites" element={<FavoriteTable />} />
                      <Route path="/reports" element={<ReportTable />} />
                
                </Route>

                <Route path="*" element={<Navigate to="/" replace />} />

            </Routes>
        </BrowserRouter>
    );
}

export default App;
