import { useEffect, useState } from "react";
import Profile from "./SideBar";
import Navbar from "../Components/Navbar";
import api from "../services/api";

export default function MedicineTable() {
    const [medicines, setMedicines] = useState([]);
    const [editingMedicine, setEditingMedicine] = useState(null);
    const [addingMedicine, setAddingMedicine] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(true);

    const user = JSON.parse(localStorage.getItem("user") || "{}");

    const roles = (user.roles || []).map(role =>
        typeof role === "string"
            ? role.toLowerCase()
            : role.role_name?.toLowerCase()
    );

    const isAdmin = roles.includes("admin");

    const fetchMedicines = async () => {
        try {
            const response = await api.get("/medicines");
            setMedicines(response.data.data || response.data);
        } catch (error) {
            alert(error.response?.data?.message || "Could not load medicines");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMedicines();
    }, []);

    const handleAdd = async (data) => {
        try {
            await api.post("/medicines", data);
            await fetchMedicines();
            setAddingMedicine(false);
            alert("Medicine added successfully");
        } catch (error) {
            alert(
                error.response?.data?.message ||
                error.response?.data?.error ||
                "Could not add medicine"
            );
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this medicine?")) return;

        try {
            await api.delete(`/medicines/${id}`);

            setMedicines(prev =>
                prev.filter(medicine => medicine.medicine_id !== id)
            );

            alert("Medicine deleted successfully");
        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Could not delete medicine"
            );
        }
    };

    const handleUpdate = async (id, data) => {
        try {
            await api.put(`/medicines/${id}`, data);
            await fetchMedicines();
            setEditingMedicine(null);
            alert("Medicine updated successfully");
        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Could not update medicine"
            );
        }
    };

    const filteredMedicines = medicines.filter(medicine =>
        `${medicine.name} ${medicine.miligrams} ${medicine.description} ${medicine.category?.name || ""}`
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

                            <h2 className="mt-1 text-2xl font-bold">
                                Medicine Management
                            </h2>
                        </div>

                        <div className="flex flex-col gap-3 sm:flex-row">
                            <input
                                value={searchTerm}
                                onChange={e => setSearchTerm(e.target.value)}
                                placeholder="Search medicines..."
                                className="w-full sm:w-64 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none"
                            />

                            {isAdmin && (
                                <button
                                    onClick={() => {
                                        setEditingMedicine(null);
                                        setAddingMedicine(true);
                                    }}
                                    className="rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-teal-700"
                                >
                                    + Add Medicine
                                </button>
                            )}
                        </div>
                    </div>

                    {loading ? (
                        <p>Loading medicines...</p>
                    ) : addingMedicine && isAdmin ? (
                        <MedicineForm
                            onCancel={() => setAddingMedicine(false)}
                            onSubmit={handleAdd}
                            title="Add Medicine"
                            buttonText="Add Medicine"
                        />
                    ) : editingMedicine && isAdmin ? (
                        <MedicineForm
                            medicine={editingMedicine}
                            onCancel={() => setEditingMedicine(null)}
                            onSubmit={data =>
                                handleUpdate(editingMedicine.medicine_id, data)
                            }
                            title="Edit Medicine"
                            buttonText="Save Changes"
                        />
                    ) : (
                        <div className="overflow-x-auto rounded-lg bg-white shadow-sm">
                            <table className="w-full text-left text-sm">
                                <thead className="border-b border-gray-200 text-gray-600">
                                    <tr>
                                        <th className="px-6 py-4">Name</th>
                                        <th className="px-6 py-4">Miligrams</th>
                                        <th className="px-6 py-4">Description</th>
                                        <th className="px-6 py-4">Category</th>
                                        {isAdmin && (
                                            <th className="px-6 py-4 text-right">
                                                Actions
                                            </th>
                                        )}
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100">
                                    {filteredMedicines.map(medicine => (
                                        <tr key={medicine.medicine_id}>
                                            <td className="px-6 py-4">
                                                {medicine.name}
                                            </td>

                                            <td className="px-6 py-4">
                                                {medicine.miligrams}
                                            </td>

                                            <td className="px-6 py-4">
                                                {medicine.description}
                                            </td>

                                            <td className="px-6 py-4">
                                                {medicine.category?.name || "No category"}
                                            </td>

                                            {isAdmin && (
                                                <td className="px-6 py-4 text-right space-x-4">
                                                    <button
                                                        onClick={() => setEditingMedicine(medicine)}
                                                        className="text-teal-700 font-medium"
                                                    >
                                                        Edit
                                                    </button>

                                                    <button
                                                        onClick={() => handleDelete(medicine.medicine_id)}
                                                        className="text-red-600 font-medium"
                                                    >
                                                        Delete
                                                    </button>
                                                </td>
                                            )}
                                        </tr>
                                    ))}

                                    {filteredMedicines.length === 0 && (
                                        <tr>
                                            <td
                                                colSpan={isAdmin ? 5 : 4}
                                                className="px-6 py-8 text-center text-gray-500"
                                            >
                                                No medicines found.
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

function MedicineForm({
    medicine,
    onCancel,
    onSubmit,
    title,
    buttonText
}) {
    const [data, setData] = useState({
        name: medicine?.name || "",
        miligrams: medicine?.miligrams || "",
        description: medicine?.description || "",
        category_id: medicine?.category_id || ""
    });

    const [categories, setCategories] = useState([]);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await api.get("/categories");
                setCategories(response.data.data || response.data);
            } catch (error) {
                console.error("FETCH CATEGORIES ERROR:", error);
                alert(
                    error.response?.data?.message ||
                    "Could not load categories"
                );
            }
        };

        fetchCategories();
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (
            !data.name.trim() ||
            !data.miligrams ||
            !data.description.trim() ||
            !data.category_id
        ) {
            alert("Please fill in all fields");
            return;
        }

        if (Number(data.miligrams) <= 0) {
            alert("Miligrams must be greater than 0");
            return;
        }

        onSubmit({
            name: data.name.trim(),
            miligrams: Number(data.miligrams),
            description: data.description.trim(),
            category_id: Number(data.category_id)
        });
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="max-w-2xl space-y-5 rounded-lg bg-white p-6 shadow-sm"
        >
            <h3 className="text-xl font-semibold">{title}</h3>

            <div>
                <label className="mb-2 block text-sm">Medicine Name</label>
                <input
                    type="text"
                    value={data.name}
                    onChange={e =>
                        setData({ ...data, name: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none"
                    placeholder="Enter medicine name"
                />
            </div>

            <div>
                <label className="mb-2 block text-sm">Miligrams</label>
                <input
                    type="number"
                    min="1"
                    value={data.miligrams}
                    onChange={e =>
                        setData({ ...data, miligrams: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none"
                    placeholder="Enter miligrams"
                />
            </div>

            <div>
                <label className="mb-2 block text-sm">Description</label>
                <textarea
                    value={data.description}
                    onChange={e =>
                        setData({ ...data, description: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none"
                    rows="3"
                    placeholder="Enter description"
                />
            </div>

            <div>
                <label className="mb-2 block text-sm">Category</label>
                <select
                    value={data.category_id}
                    onChange={e =>
                        setData({ ...data, category_id: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 outline-none"
                >
                    <option value="">Select category</option>

                    {categories.map(category => (
                        <option key={category.id} value={category.id}>
                            {category.name}
                        </option>
                    ))}
                </select>
            </div>

            <div className="flex gap-3 pt-2">
                <button
                    type="submit"
                    className="rounded-lg bg-teal-600 px-5 py-2.5 text-sm text-white hover:bg-teal-700"
                >
                    {buttonText}
                </button>

                <button
                    type="button"
                    onClick={onCancel}
                    className="rounded-lg bg-gray-100 px-5 py-2.5 text-sm text-gray-700 hover:bg-gray-200"
                >
                    Cancel
                </button>
            </div>
        </form>
    );
}
