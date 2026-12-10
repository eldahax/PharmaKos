import { useEffect, useState } from "react";
import Profile from "./SideBar";
import Navbar from "../Components/Navbar";
import api from "../services/api";

export default function PharmacyTable() {
    const [pharmacies, setPharmacies] = useState([]);
    const [editingPharmacy, setEditingPharmacy] = useState(null);
    const [addingPharmacy, setAddingPharmacy] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(true);

    const fetchPharmacies = async () => {
        try {
            const response = await api.get("/pharmacies");
            setPharmacies(response.data.data || response.data);
        } catch (error) {
            console.error("FETCH PHARMACIES ERROR:", error);
            alert(error.response?.data?.message || "Could not load pharmacies");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPharmacies();
    }, []);

    const handleAdd = async (data) => {
        try {
            await api.post("/pharmacies", data);
            await fetchPharmacies();
            setAddingPharmacy(false);
            alert("Pharmacy added successfully");
        } catch (error) {
            console.error("ADD PHARMACY ERROR:", error);
            alert(
                error.response?.data?.message ||
                error.response?.data?.error ||
                "Could not add pharmacy"
            );
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this pharmacy?")) return;

        try {
            await api.delete(`/pharmacies/${id}`);

            setPharmacies(prev =>
                prev.filter(pharmacy => pharmacy.license_id !== id)
            );

            alert("Pharmacy deleted successfully");
        } catch (error) {
            console.error("DELETE PHARMACY ERROR:", error);
            alert(
                error.response?.data?.message ||
                error.response?.data?.error ||
                "Could not delete pharmacy"
            );
        }
    };

    const handleUpdate = async (id, data) => {
        try {
            await api.put(`/pharmacies/${id}`, data);
            await fetchPharmacies();
            setEditingPharmacy(null);
            alert("Pharmacy updated successfully");
        } catch (error) {
            console.error("UPDATE PHARMACY ERROR:", error);
            alert(
                error.response?.data?.message ||
                error.response?.data?.error ||
                "Could not update pharmacy"
            );
        }
    };

    const filteredPharmacies = pharmacies.filter(pharmacy =>
        `${pharmacy.name} ${pharmacy.business_number} ${pharmacy.location}`
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
    );

    return (
        <>
            <Navbar />

            <div className="flex min-h-screen bg-slate-50 text-slate-900">
                <Profile />

                <main className="flex-1 p-6 sm:p-10">
                    <div className="mb-8 flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <p className="text-sm text-teal-700">
                                Administration
                            </p>
                            <h2 className="mt-1 text-2xl font-bold">
                                Pharmacy Management
                            </h2>
                        </div>

                        <div className="flex flex-col gap-3 sm:flex-row">
                            <input
                                value={searchTerm}
                                onChange={e => setSearchTerm(e.target.value)}
                                placeholder="Search pharmacies..."
                                className="w-full sm:w-64 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none"
                            />

                            <button
                                onClick={() => {
                                    setEditingPharmacy(null);
                                    setAddingPharmacy(true);
                                }}
                                className="rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-teal-700"
                            >
                                + Add Pharmacy
                            </button>
                        </div>
                    </div>

                    {loading ? (
                        <p>Loading pharmacies...</p>
                    ) : addingPharmacy ? (
                        <PharmacyForm
                            onCancel={() => setAddingPharmacy(false)}
                            onSubmit={handleAdd}
                            title="Add Pharmacy"
                            buttonText="Add Pharmacy"
                        />
                    ) : editingPharmacy ? (
                        <PharmacyForm
                            pharmacy={editingPharmacy}
                            onCancel={() => setEditingPharmacy(null)}
                            onSubmit={data =>
                                handleUpdate(editingPharmacy.license_id, data)
                            }
                            title="Edit Pharmacy"
                            buttonText="Save Changes"
                        />
                    ) : (
                        <div className="overflow-x-auto rounded-lg bg-white shadow-sm">
                            <table className="w-full text-left text-sm">
                                <thead className="border-b border-gray-200 text-gray-600">
                                    <tr>
                                        <th className="px-6 py-4">Pharmacy Name</th>
                                        <th className="px-6 py-4">Business Number</th>
                                        <th className="px-6 py-4">Location</th>
                                        <th className="px-6 py-4">Logo</th>
                                        <th className="px-6 py-4 text-right">Actions</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100">
                                    {filteredPharmacies.map(pharmacy => (
                                        <tr key={pharmacy.license_id}>
                                            <td className="px-6 py-4 font-medium">
                                                {pharmacy.name}
                                            </td>

                                            <td className="px-6 py-4">
                                                {pharmacy.business_number}
                                            </td>

                                            <td className="px-6 py-4">
                                                {pharmacy.location}
                                            </td>

                                            <td className="px-6 py-4">
                                                {pharmacy.logo ? (
                                                    <img
                                                        src={pharmacy.logo}
                                                        alt="Pharmacy logo"
                                                        className="h-10 w-10 rounded-lg object-cover"
                                                    />
                                                ) : (
                                                    <span className="text-gray-400">
                                                        No logo
                                                    </span>
                                                )}
                                            </td>

                                            <td className="px-6 py-4 text-right space-x-4">
                                                <button
                                                    onClick={() => setEditingPharmacy(pharmacy)}
                                                    className="text-teal-700 font-medium"
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    onClick={() => handleDelete(pharmacy.license_id)}
                                                    className="text-red-600 font-medium"
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))}

                                    {filteredPharmacies.length === 0 && (
                                        <tr>
                                            <td colSpan="5" className="px-6 py-8 text-center text-gray-500">
                                                No pharmacies found.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    )}
                </main>
            </div>
        </>
    );
}

function PharmacyForm({ pharmacy, onCancel, onSubmit, title, buttonText }) {
    const [data, setData] = useState({
        license_id: pharmacy?.license_id || "",
        name: pharmacy?.name || "",
        business_number: pharmacy?.business_number || "",
        logo: pharmacy?.logo || "",
        location: pharmacy?.location || ""
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        if (
            !data.license_id ||
            !data.name.trim() ||
            !data.business_number.trim() ||
            !data.location.trim()
        ) {
            alert("Please fill in all required fields");
            return;
        }

        if (!Number.isInteger(Number(data.license_id)) || Number(data.license_id) <= 0) {
            alert("License ID must be a positive number");
            return;
        }

        onSubmit({
            license_id: Number(data.license_id),
            name: data.name.trim(),
            business_number: data.business_number.trim(),
            logo: data.logo.trim() || null,
            location: data.location.trim()
        });
    };

    return (
        <form onSubmit={handleSubmit} className="max-w-2xl space-y-5 rounded-lg bg-white p-6 shadow-sm">
            <h3 className="text-xl font-semibold">{title}</h3>

            <div>
                <label className="mb-2 block text-sm">Pharmacy License ID</label>
                <input
                    type="number"
                    min="1"
                    value={data.license_id}
                    disabled={!!pharmacy}
                    onChange={e => setData({ ...data, license_id: e.target.value })}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none disabled:bg-gray-100"
                    placeholder="Enter license ID"
                />
            </div>

            <div>
                <label className="mb-2 block text-sm">Pharmacy Name</label>
                <input
                    type="text"
                    value={data.name}
                    onChange={e => setData({ ...data, name: e.target.value })}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none"
                    placeholder="Enter pharmacy name"
                />
            </div>

            <div>
                <label className="mb-2 block text-sm">Business Number</label>
                <input
                    type="text"
                    value={data.business_number}
                    onChange={e => setData({ ...data, business_number: e.target.value })}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none"
                    placeholder="Enter business number"
                />
            </div>

            <div>
                <label className="mb-2 block text-sm">Location</label>
                <input
                    type="text"
                    value={data.location}
                    onChange={e => setData({ ...data, location: e.target.value })}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none"
                    placeholder="Enter location"
                />
            </div>

            <div>
                <label className="mb-2 block text-sm">Logo (URL)</label>
                <input
                    type="text"
                    value={data.logo}
                    onChange={e => setData({ ...data, logo: e.target.value })}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none"
                    placeholder="Enter logo URL"
                />
            </div>

            <div className="flex gap-3 pt-2">
                <button type="submit" className="rounded-lg bg-teal-600 px-5 py-2.5 text-sm text-white hover:bg-teal-700">
                    {buttonText}
                </button>

                <button type="button" onClick={onCancel} className="rounded-lg bg-gray-100 px-5 py-2.5 text-sm text-gray-700 hover:bg-gray-200">
                    Cancel
                </button>
            </div>
        </form>
    );
}


