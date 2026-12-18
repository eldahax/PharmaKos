
import { useEffect, useState } from "react";
import Profile from "./SideBar";
import Navbar from "../Components/Navbar";
import api from "../services/api";

export default function PharmacistTable() {
    const [pharmacists, setPharmacists] = useState([]);
    const [branches, setBranches] = useState([]);
    const [editingPharmacist, setEditingPharmacist] = useState(null);
    const [showAddForm, setShowAddForm] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(true);

    
    const user = JSON.parse(localStorage.getItem("user") || "{}");

    const roles = (user.roles || []).map(role =>
        typeof role === "string"
            ? role.toLowerCase()
            : role.role_name?.toLowerCase()
    );

    const isAdmin = roles.includes("admin");
    const isPharmacy = roles.includes("pharmacy");

    const canView = isAdmin || isPharmacy;
    const canAdd = isPharmacy;
    const canEdit = isAdmin || isPharmacy;
    const canDelete = isAdmin;

    const config = {
        headers: {
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`
        }
    };

    const fetchPharmacists = async () => {
        try {
            const response = await api.get("/pharmacists", config);
            setPharmacists(response.data.data || response.data || []);
        } catch (error) {
            console.log("Could not load pharmacists:", error);
            setPharmacists([]);
        } finally {
            setLoading(false);
        }
    };

    const fetchBranches = async () => {
        try {
            const response = await api.get("/branches", config);
            setBranches(response.data.data || response.data || []);
        } catch (error) {
            console.log("Could not load branches:", error);
            setBranches([]);
        }
    };

    useEffect(() => {
        if (canView) {
            fetchPharmacists();
            fetchBranches();
        } else {
            setLoading(false);
        }
    }, []);

    const handleDelete = async (id) => {
        if (!canDelete) return;

        if (!window.confirm("Delete this pharmacist?")) return;

        try {
            await api.delete(`/pharmacists/${id}`, config);

            setPharmacists(prev =>
                prev.filter(
                    pharmacist => pharmacist.pharmacist_id !== id
                )
            );

            alert("Pharmacist deleted successfully");
        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Could not delete pharmacist"
            );
        }
    };

    const handleUpdate = async (id, data) => {
        if (!canEdit) return;

        try {
            await api.put(`/pharmacists/${id}`, data, config);

            await fetchPharmacists();
            setEditingPharmacist(null);

            alert("Pharmacist updated successfully");
        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Could not update pharmacist"
            );
        }
    };

    const handleAdd = async (data) => {
        if (!canAdd) return;

        try {
            await api.post("/pharmacists", data, config);

            await fetchPharmacists();
            setShowAddForm(false);

            alert("Pharmacist created successfully");
        } catch (error) {
            throw error;
        }
    };

    const filteredPharmacists = pharmacists.filter(pharmacist =>
        `${pharmacist.first_name} ${pharmacist.last_name} ${pharmacist.email}`
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
    );

    if (!canView) {
        return (
            <>
                <Navbar />
                <div className="p-8 text-center text-gray-600">
                    You are not authorized to view pharmacists.
                </div>
            </>
        );
    }

    return (
        <>
            <Navbar />

            <div className="flex min-h-screen bg-slate-50 text-slate-900">
                <Profile />

                <main className="flex-1 p-6 sm:p-10">
                    <div className="mb-8 flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          

                            <h2 className="mt-1 text-2xl font-bold">
                                Pharmacist Management
                            </h2>
                        </div>

                        <div className="flex flex-col gap-3 sm:flex-row">
                            <input
                                value={searchTerm}
                                onChange={e => setSearchTerm(e.target.value)}
                                placeholder="Search pharmacists..."
                                className="w-full sm:w-64 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none"
                            />

                            {canAdd && (
                                <button
                                    onClick={() => {
                                        setShowAddForm(!showAddForm);
                                        setEditingPharmacist(null);
                                    }}
                                    className="rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-teal-800"
                                >
                                    {showAddForm ? "Cancel" : "+ Add Pharmacist"}
                                </button>
                            )}
                        </div>
                    </div>

                    {showAddForm ? (
                        <AddPharmacistForm
                            onCancel={() => setShowAddForm(false)}
                            onAdd={handleAdd}
                            branches={branches}
                        />
                    ) : loading ? (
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

                                        {(canEdit || canDelete) && (
                                            <th className="px-6 py-4 text-right">
                                                Actions
                                            </th>
                                        )}
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100">
                                    {filteredPharmacists.map(pharmacist => (
                                        <tr key={pharmacist.pharmacist_id}>
                                            <td className="px-6 py-4">
                                                {pharmacist.first_name}
                                            </td>

                                            <td className="px-6 py-4">
                                                {pharmacist.last_name}
                                            </td>

                                            <td className="px-6 py-4">
                                                {pharmacist.email}
                                            </td>

                                            <td className="px-6 py-4">
                                                {pharmacist.status}
                                            </td>

                                            {(canEdit || canDelete) && (
                                                <td className="px-6 py-4 text-right space-x-4">
                                                    {canEdit && (
                                                        <button
                                                            onClick={() => {
                                                                setEditingPharmacist(pharmacist);
                                                                setShowAddForm(false);
                                                            }}
                                                            className="text-teal-700 font-medium"
                                                        >
                                                            Edit
                                                        </button>
                                                    )}

                                                    {canDelete && (
                                                        <button
                                                            onClick={() =>
                                                                handleDelete(pharmacist.pharmacist_id)
                                                            }
                                                            className="text-red-600 font-medium"
                                                        >
                                                            Delete
                                                        </button>
                                                    )}
                                                </td>
                                            )}
                                        </tr>
                                    ))}

                                    {filteredPharmacists.length === 0 && (
                                        <tr>
                                            <td
                                                colSpan={canEdit || canDelete ? 5 : 4}
                                                className="px-6 py-8 text-center text-gray-500"
                                            >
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

function AddPharmacistForm({ onCancel, onAdd, branches }) {
    const [formData, setFormData] = useState({
        first_name: "",
        last_name: "",
        email: "",
        password: "",
        is_active: true,
        status: "pending",
        branch_id: ""
    });

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [saving, setSaving] = useState(false);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        if (
            !formData.first_name.trim() ||
            !formData.last_name.trim() ||
            !formData.email.trim() ||
            !formData.password ||
            !formData.branch_id
        ) {
            setError("Please fill in all required fields and select a branch.");
            return;
        }

        setSaving(true);

        try {
            await onAdd({
                ...formData,
                branch_id: Number(formData.branch_id)
            });

            setSuccess("Pharmacist created successfully!");
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Something went wrong"
            );
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="max-w-2xl rounded-lg bg-white p-6 shadow-sm">
            <h3 className="text-xl font-semibold text-slate-800">
                Add Pharmacist
            </h3>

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
                        Select Branch
                    </label>

                    <select
                        name="branch_id"
                        value={formData.branch_id}
                        onChange={handleChange}
                        required
                        className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-teal-600"
                    >
                        <option value="">Select a branch</option>

                        {branches.map(branch => (
                            <option
                                key={branch.branch_id}
                                value={branch.branch_id}
                            >
                                {branch.branch_name} - {branch.address}
                            </option>
                        ))}
                    </select>

                    {branches.length === 0 && (
                        <p className="mt-2 text-sm text-red-600">
                            No branches found. Please create a branch first.
                        </p>
                    )}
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
                    <p className="rounded-lg bg-teal-50 p-3 text-sm text-teal-700">
                        {success}
                    </p>
                )}

                <div className="flex gap-3 pt-2">
                    <button
                        type="submit"
                        disabled={saving || branches.length === 0}
                        className="rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-teal-800 disabled:opacity-50"
                    >
                        {saving ? "Creating..." : "Create Pharmacist"}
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
        </div>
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
            <h3 className="text-xl font-semibold">
                Edit Pharmacist
            </h3>

            <div>
                <label className="mb-2 block text-sm">
                    First Name
                </label>

                <input
                    value={data.first_name}
                    onChange={e =>
                        setData({ ...data, first_name: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none"
                />
            </div>

            <div>
                <label className="mb-2 block text-sm">
                    Last Name
                </label>

                <input
                    value={data.last_name}
                    onChange={e =>
                        setData({ ...data, last_name: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none"
                />
            </div>

            <div>
                <label className="mb-2 block text-sm">
                    Email
                </label>

                <input
                    type="email"
                    value={data.email}
                    onChange={e =>
                        setData({ ...data, email: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none"
                />
            </div>

            <div>
                <label className="mb-2 block text-sm">
                    Status
                </label>

                <select
                    value={data.status}
                    onChange={e =>
                        setData({ ...data, status: e.target.value })
                    }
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
