
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import Navbar from "../Components/Navbar";
import Sidebar from "./SideBar";

function PersonalProfile() {
    const navigate = useNavigate();

    const [user, setUser] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("user")) || null;
        } catch {
            return null;
        }
    });

    const [formData, setFormData] = useState({});
    const [editing, setEditing] = useState(false);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const roles = user?.roles || [];
    const role = roles[0];

    const pharmacy = user?.pharmacy || {};
    const pharmacist = user?.pharmacist || {};
    const customer = user?.customer || {};
    const administrator = user?.administrator || {};

    useEffect(() => {
        const token = localStorage.getItem("accessToken");

        if (!token) {
            navigate("/login", { replace: true });
            return;
        }

        const getProfile = async () => {
            try {
                const res = await api.get("/users/profile");

                const profileData = res.data.user || res.data;

                setUser(profileData);
                localStorage.setItem("user", JSON.stringify(profileData));

                setFormData({
                    first_name: profileData.first_name || "",
                    last_name: profileData.last_name || "",
                    email: profileData.email || "",
                    address: profileData.customer?.address || profileData.address || "",
                    pharmacy_name: profileData.pharmacy?.name || "",
                    location: profileData.pharmacy?.location || "",
                    department: profileData.administrator?.department || "",
                    branch_id: profileData.pharmacist?.branch_id || ""
                });

            }  catch (err) {
   

    setError(
        err.response?.data?.message ||
        "Could not load profile information"
    );
} finally {
    setLoading(false);
}
        };

        getProfile();
    }, [navigate]);

    

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));

        setError("");
        setSuccess("");
    };

    const handleEdit = () => {
        setEditing(true);
        setError("");
        setSuccess("");
    };

    const handleCancel = () => {
        setFormData({
            first_name: user.first_name || "",
            last_name: user.last_name || "",
            email: user.email || "",
            address: customer.address || user.address || "",
            pharmacy_name: pharmacy.name || "",
            location: pharmacy.location || "",
            department: administrator.department || "",
            branch_id: pharmacist.branch_id || ""
        });

        setEditing(false);
        setError("");
        setSuccess("");
    };

    const handleSave = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        if (!formData.first_name?.trim() && role !== "pharmacy") {
            setError("First name is required");
            return;
        }

        if (!formData.last_name?.trim() && role !== "pharmacy") {
            setError("Last name is required");
            return;
        }

        if (!formData.email?.trim() && role !== "pharmacy") {
            setError("Email is required");
            return;
        }

        let endpoint = "";
        let payload = {};

        if (role === "admin") {
            endpoint = `/users/${user.user_id}`;

            payload = {
                first_name: formData.first_name.trim(),
                last_name: formData.last_name.trim(),
                email: formData.email.trim().toLowerCase()
            };

        } else if (role === "customer") {
            endpoint = `/customers/${user.user_id}`;

            payload = {
                first_name: formData.first_name.trim(),
                last_name: formData.last_name.trim(),
                email: formData.email.trim().toLowerCase(),
                address: formData.address.trim()
            };

        } else if (role === "pharmacy") {
            const licenseId = pharmacy.license_id || user.license_id;

            if (!licenseId) {
                setError("Pharmacy license ID is missing from profile data");
                return;
            }

            if (!formData.pharmacy_name?.trim()) {
                setError("Pharmacy name is required");
                return;
            }

            endpoint = `/pharmacies/${licenseId}`;

            payload = {
                name: formData.pharmacy_name.trim(),
                location: formData.location.trim()
            };

        } else if (role === "pharmacist") {
            const pharmacistId =
                pharmacist.id ||
                pharmacist.pharmacist_id ||
                user.user_id;

            endpoint = `/pharmacists/${pharmacistId}`;

            payload = {
                first_name: formData.first_name.trim(),
                last_name: formData.last_name.trim(),
                email: formData.email.trim().toLowerCase()
            };

        } else {
            setError("Your account cannot update profile information");
            return;
        }

        try {
            setSaving(true);

            const res = await api.put(endpoint, payload);

            const updatedData =
                res.data.user ||
                res.data.pharmacy ||
                res.data.customer ||
                res.data.pharmacist ||
                res.data;

            let updatedUser = { ...user };

            if (role === "pharmacy") {
                updatedUser.pharmacy = {
                    ...pharmacy,
                    ...updatedData,
                    name: formData.pharmacy_name.trim(),
                    location: formData.location.trim()
                };

            } else if (role === "customer") {
                updatedUser = {
                    ...updatedUser,
                    ...updatedData,
                    first_name: formData.first_name.trim(),
                    last_name: formData.last_name.trim(),
                    email: formData.email.trim().toLowerCase(),
                    customer: {
                        ...customer,
                        address: formData.address.trim()
                    }
                };

            } else if (role === "pharmacist") {
                updatedUser = {
                    ...updatedUser,
                    ...updatedData,
                    first_name: formData.first_name.trim(),
                    last_name: formData.last_name.trim(),
                    email: formData.email.trim().toLowerCase()
                };

            } else {
                updatedUser = {
                    ...updatedUser,
                    ...updatedData,
                    first_name: formData.first_name.trim(),
                    last_name: formData.last_name.trim(),
                    email: formData.email.trim().toLowerCase()
                };
            }

            setUser(updatedUser);
            localStorage.setItem("user", JSON.stringify(updatedUser));

            setEditing(false);
            setSuccess("Profile updated successfully!");

        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.response?.data?.error ||
                "Failed to update profile"
            );
        } finally {
            setSaving(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        localStorage.removeItem("user");

        navigate("/login", { replace: true });
    };

    const renderField = (label, name, editable = true) => (
        <div>
            <label className="block text-sm text-slate-500 mb-2">
                {label}
            </label>

            {editing && editable ? (
                <input
                    type="text"
                    name={name}
                    value={formData[name] || ""}
                    onChange={handleChange}
                    className="w-full p-3 border border-slate-200 rounded-lg outline-none focus:border-teal-500 text-slate-700"
                />
            ) : (
                <p className="font-semibold text-slate-800 break-words">
                    {formData[name] || "-"}
                </p>
            )}
        </div>
    );

    if (loading) {
        return (
            <>
                <Navbar />
                <div className="min-h-screen flex items-center justify-center text-slate-600">
                    Loading profile...
                </div>
            </>
        );
    }

    if (!user) {
        return (
            <>
                <Navbar />
                <div className="min-h-screen flex items-center justify-center">
                    <p className="text-red-500">
                        Profile information is unavailable.
                    </p>
                </div>
            </>
        );
    }

    return (
        <>
            <Navbar />

            <div className="min-h-screen bg-slate-50 px-4 py-10">
                <div className="max-w-9xl mx-auto flex flex-col md:flex-row gap-6">

                    <Sidebar />

                    <div className="flex-1 min-w-0">
                        <div className="bg-white rounded-2xl shadow-md border border-slate-100 p-6 sm:p-8">

                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">

                                <div>
                                    <h1 className="text-3xl font-bold text-slate-800">
                                        My Profile
                                    </h1>

                                    <p className="text-slate-500 mt-2">
                                        Manage your PharmaKos account information.
                                    </p>
                                </div>

                                {!editing && (
                                    <button
                                        onClick={handleEdit}
                                        className="bg-teal-600 hover:bg-teal-700 text-white font-semibold px-6 py-3 rounded-lg transition"
                                    >
                                        Edit Profile
                                    </button>
                                )}
                            </div>

                            <div className="flex items-center gap-4 mb-8 pb-6 border-b border-slate-100">
                                <div className="w-16 h-16 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 text-2xl font-bold">
                                    {user.first_name?.charAt(0)?.toUpperCase() || "U"}
                                </div>

                                <div>
                                    <h2 className="text-xl font-bold text-slate-800">
                                        {user.first_name} {user.last_name}
                                    </h2>

                                    <p className="text-slate-500 text-sm">
                                        {user.email}
                                    </p>

                                    <span className="inline-block mt-2 bg-teal-50 text-teal-700 px-3 py-1 rounded-full text-sm font-medium capitalize">
                                        {role || "User"}
                                    </span>
                                </div>
                            </div>

                            {error && (
                                <p className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-5">
                                    {error}
                                </p>
                            )}

                            {success && (
                                <p className="bg-teal-50 text-teal-700 p-3 rounded-lg text-sm mb-5">
                                    {success}
                                </p>
                            )}

                            <form onSubmit={handleSave}>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                                    {role !== "pharmacy" && (
                                        <>
                                            {renderField("First Name", "first_name")}
                                            {renderField("Last Name", "last_name")}
                                            {renderField("Email Address", "email")}
                                        </>
                                    )}

                                    {role === "customer" && (
                                        renderField("Address", "address")
                                    )}

                                    {role === "pharmacy" && (
                                        <>
                                            {renderField("Pharmacy Name", "pharmacy_name")}
                                            {renderField("Location", "location")}

                                            <div>
                                                <label className="block text-sm text-slate-500 mb-2">
                                                    License ID
                                                </label>
                                                <p className="font-semibold text-slate-800">
                                                    {pharmacy.license_id || user.license_id || "-"}
                                                </p>
                                                <p className="text-xs text-slate-400 mt-1">
                                                    This information cannot be changed.
                                                </p>
                                            </div>

                                            <div>
                                                <label className="block text-sm text-slate-500 mb-2">
                                                    Business Number
                                                </label>
                                                <p className="font-semibold text-slate-800">
                                                    {pharmacy.business_number || user.business_number || "-"}
                                                </p>
                                                <p className="text-xs text-slate-400 mt-1">
                                                    This information cannot be changed.
                                                </p>
                                            </div>

                                            <div>
                                                <label className="block text-sm text-slate-500 mb-2">
                                                    Owner Email
                                                </label>
                                                <p className="font-semibold text-slate-800 break-all">
                                                    {user.email || "-"}
                                                </p>
                                            </div>
                                        </>
                                    )}

                                    {role === "admin" && (
                                        renderField("Department", "department", false)
                                    )}

                                    {role === "pharmacist" && (
                                        <>
                                            <div>
                                                <label className="block text-sm text-slate-500 mb-2">
                                                    Branch ID
                                                </label>
                                                <p className="font-semibold text-slate-800">
                                                    {pharmacist.branch_id || "-"}
                                                </p>
                                            </div>

                                            <div>
                                                <label className="block text-sm text-slate-500 mb-2">
                                                    Pharmacist Status
                                                </label>
                                                <p className="font-semibold text-slate-800 capitalize">
                                                    {pharmacist.status || "-"}
                                                </p>
                                            </div>
                                        </>
                                    )}

                                    <div>
                                        <label className="block text-sm text-slate-500 mb-2">
                                            Account Status
                                        </label>

                                        <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                                            user.is_active
                                                ? "bg-teal-50 text-teal-700"
                                                : "bg-red-50 text-red-600"
                                        }`}>
                                            {user.is_active ? "Active" : "Inactive"}
                                        </span>
                                    </div>

                                </div>

                                {editing && (
                                    <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-slate-100">
                                        <button
                                            type="button"
                                            onClick={handleCancel}
                                            disabled={saving}
                                            className="px-6 py-3 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 transition"
                                        >
                                            Cancel
                                        </button>

                                        <button
                                            type="submit"
                                            disabled={saving}
                                            className="px-6 py-3 rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-semibold transition disabled:opacity-60"
                                        >
                                            {saving ? "Saving..." : "Save Changes"}
                                        </button>
                                    </div>
                                )}
                            </form>

                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default PersonalProfile;
