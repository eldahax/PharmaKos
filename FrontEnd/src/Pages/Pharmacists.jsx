
import { useEffect, useState } from "react";
import Profile from "./SideBar";
import Navbar from "../Components/Navbar";
import api from "../services/api";

export default function PharmacistTable() {
    const [pharmacists, setPharmacists] = useState([]);
    const [editingPharmacist, setEditingPharmacist] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(true);

    const config = {
        headers: {
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`
        }
    };const fetchPharmacists = async () => {
    try {
        const response = await api.get("/pharmacists", {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("accessToken")}`
            }
        });

        setPharmacists(response.data.data || []);
    } catch (error) {
        setPharmacists([]);
    } finally {
        setLoading(false);
    }
};

    useEffect(() => {
        fetchPharmacists();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this pharmacist?")) return;

        try {
            await api.delete(`/pharmacists/${id}`, config);

            setPharmacists(pharmacists.filter(
                pharmacist => pharmacist.pharmacist_id !== id
            ));
        } catch (error) {
            alert(error.response?.data?.message || "Could not delete pharmacist");
        }
    };

    const handleUpdate = async (id, data) => {
        try {
            await api.put(`/pharmacists/${id}`, data, config);

            await fetchPharmacists();
            setEditingPharmacist(null);
        } catch (error) {
            alert(error.response?.data?.message || "Could not update pharmacist");
        }
    };

    const filteredPharmacists = pharmacists.filter(pharmacist =>
        `${pharmacist.first_name} ${pharmacist.last_name} ${pharmacist.email}`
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
                            <p className="text-sm text-teal-700">Administration</p>
                            <h2 className="mt-1 text-2xl font-bold">
                                Pharmacist Management
                            </h2>
                        </div>

                        <input
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                            placeholder="Search pharmacists..."
                            className="w-full sm:w-64 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none"
                        />
                    </div>

                    {loading ? (
                        <p>Loading pharmacists...</p>
                    ) : editingPharmacist ? (
                        <EditPharmacistForm
                            pharmacist={editingPharmacist}
                            onCancel={() => setEditingPharmacist(null)}
                            onUpdate={handleUpdate}
                        />
                    ) : (
                        <div className="overflow-x-auto rounded-lg bg-white shadow-sm">
                            <table className="w-full text-left text-sm">
                                <thead className="border-b border-gray-200 text-gray-600">
                                    <tr>
                                        <th className="px-6 py-4">First Name</th>
                                        <th className="px-6 py-4">Last Name</th>
                                        <th className="px-6 py-4">Email</th>
                                        <th className="px-6 py-4">Status</th>
                                        <th className="px-6 py-4 text-right">Actions</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100">
                                    {filteredPharmacists.map(pharmacist => (
                                        <tr key={pharmacist.pharmacist_id}>
                                            <td className="px-6 py-4">{pharmacist.first_name}</td>
                                            <td className="px-6 py-4">{pharmacist.last_name}</td>
                                            <td className="px-6 py-4">{pharmacist.email}</td>
                                            <td className="px-6 py-4">{pharmacist.status}</td>

                                            <td className="px-6 py-4 text-right space-x-4">
                                                <button
                                                    onClick={() => setEditingPharmacist(pharmacist)}
                                                    className="text-teal-700 font-medium"
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    onClick={() => handleDelete(pharmacist.pharmacist_id)}
                                                    className="text-red-600 font-medium"
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))}

                                    {filteredPharmacists.length === 0 && (
                                        <tr>
                                            <td colSpan="5" className="px-6 py-8 text-center text-gray-500">
                                                No pharmacists found.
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

function EditPharmacistForm({ pharmacist, onCancel, onUpdate }) {
    const [data, setData] = useState({
        first_name: pharmacist.first_name || "",
        last_name: pharmacist.last_name || "",
        email: pharmacist.email || "",
        status: pharmacist.status || "pending"
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        if (
            !data.first_name.trim() ||
            !data.last_name.trim() ||
            !data.email.trim()
        ) {
            alert("Please fill in all fields");
            return;
        }

        onUpdate(pharmacist.pharmacist_id, data);
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="max-w-2xl space-y-5 rounded-lg bg-white p-6 shadow-sm"
        >
            <h3 className="text-xl font-semibold">Edit Pharmacist</h3>

            <div>
                <label className="mb-2 block text-sm">First Name</label>
                <input
                    value={data.first_name}
                    onChange={e => setData({ ...data, first_name: e.target.value })}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none"
                />
            </div>

            <div>
                <label className="mb-2 block text-sm">Last Name</label>
                <input
                    value={data.last_name}
                    onChange={e => setData({ ...data, last_name: e.target.value })}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none"
                />
            </div>

            <div>
                <label className="mb-2 block text-sm">Email</label>
                <input
                    type="email"
                    value={data.email}
                    onChange={e => setData({ ...data, email: e.target.value })}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none"
                />
            </div>

            <div>
                <label className="mb-2 block text-sm">Status</label>
                <select
                    value={data.status}
                    onChange={e => setData({ ...data, status: e.target.value })}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none"
                >
                    <option value="pending">Pending</option>
                    <option value="approved">Approved</option>
                    <option value="rejected">Rejected</option>
                </select>
            </div>

            <div className="flex gap-3 pt-2">
                <button
                    type="submit"
                    className="rounded-lg bg-teal-600 px-5 py-2.5 text-sm text-white"
                >
                    Save Changes
                </button>

                <button
                    type="button"
                    onClick={onCancel}
                    className="rounded-lg bg-gray-100 px-5 py-2.5 text-sm text-gray-700"
                >
                    Cancel
                </button>
            </div>
        </form>
    );
}
