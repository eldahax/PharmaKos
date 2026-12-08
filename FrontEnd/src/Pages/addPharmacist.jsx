
import { useState } from "react";
import api from "../services/api";

export default function AddPharmacist() {
    const [formData, setFormData] = useState({
        first_name: "",
        last_name: "",
        email: "",
        password: "",
        is_active: true,
        status: "pending"
    });

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setFormData({
            ...formData,
            [name]: type === "checkbox" ? checked : value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        if (
            !formData.first_name ||
            !formData.last_name ||
            !formData.email ||
            !formData.password
        ) {
            setError("Please fill in all required fields");
            return;
        }

        try {
            const response = await api.post("/pharmacists", formData);

            setSuccess(response.data.message);

            setFormData({
                first_name: "",
                last_name: "",
                email: "",
                password: "",
                is_active: true,
                status: "pending"
            });
        } catch (error) {
            setError(error.response?.data?.message || "Something went wrong");
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 px-4 py-12">
            <div className="mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-8 shadow-sm">

                <h1 className="text-2xl font-semibold text-slate-800">
                    Add Pharmacist
                </h1>

                <p className="mb-8 mt-2 text-sm text-slate-500">
                    Create a new pharmacist account.
                </p>

                <form onSubmit={handleSubmit} className="space-y-5">

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="mb-2 block text-sm font-medium text-slate-700">
                                First Name
                            </label>
                            <input
                                name="first_name"
                                value={formData.first_name}
                                onChange={handleChange}
                                placeholder="First name"
                                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-teal-600"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-slate-700">
                                Last Name
                            </label>
                            <input
                                name="last_name"
                                value={formData.last_name}
                                onChange={handleChange}
                                placeholder="Last name"
                                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-teal-600"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-700">
                            Email
                        </label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="pharmacist@example.com"
                            className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-teal-600"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-700">
                            Password
                        </label>
                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Enter password"
                            className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-teal-600"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-700">
                            Pharmacist Status
                        </label>
                        <select
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-teal-600"
                        >
                            <option value="pending">Pending</option>
                            <option value="approved">Approved</option>
                            <option value="rejected">Rejected</option>
                        </select>
                    </div>

                    <label className="flex items-center gap-3 text-sm text-slate-700">
                        <input
                            type="checkbox"
                            name="is_active"
                            checked={formData.is_active}
                            onChange={handleChange}
                            className="h-4 w-4 accent-teal-700"
                        />
                        Active User
                    </label>

                    {error && (
                        <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                            {error}
                        </p>
                    )}

                    {success && (
                        <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
                            {success}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="w-full rounded-lg bg-teal-700 px-4 py-3 font-medium text-white hover:bg-teal-800"
                    >
                        Create Pharmacist
                    </button>

                </form>
            </div>
        </div>
    );
}
