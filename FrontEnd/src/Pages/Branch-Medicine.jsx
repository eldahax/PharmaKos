import { useEffect, useState } from "react";
import Profile from "./SideBar";
import Navbar from "../Components/Navbar";
import api from "../services/api";

export default function BranchMedicineTable() {
    const [branchMedicines, setBranchMedicines] = useState([]);
    const [editingBranchMedicine, setEditingBranchMedicine] = useState(null);
    const [addingBranchMedicine, setAddingBranchMedicine] = useState(false);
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
    const isPharmacist = roles.includes("pharmacist");
    const isCustomer = roles.includes("customer");

    const canView = isAdmin || isPharmacy || isPharmacist || isCustomer;
    const canAdd = isAdmin || isPharmacy || isPharmacist;
    const canEdit = isAdmin || isPharmacy || isPharmacist;
    const canDelete = isAdmin || isPharmacy || isPharmacist;

    const fetchBranchMedicines = async () => {
        try {
            const response = await api.get("/branch-medicines");
            setBranchMedicines(response.data.data || response.data);
        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Could not load branch medicines"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (canView) {
            fetchBranchMedicines();
        } else {
            setLoading(false);
        }
    }, []);

    const handleAdd = async (data) => {
        if (!canAdd) return;

        try {
            await api.post("/branch-medicines", data);
            await fetchBranchMedicines();
            setAddingBranchMedicine(false);
            alert("Medicine added to branch successfully");
        } catch (error) {
            alert(
                error.response?.data?.message ||
                error.response?.data?.error ||
                "Could not add medicine to branch"
            );
        }
    };

    const handleUpdate = async (id, data) => {
        if (!canEdit) return;

        try {
            await api.put(`/branch-medicines/${id}`, data);
            await fetchBranchMedicines();
            setEditingBranchMedicine(null);
            alert("Branch medicine updated successfully");
        } catch (error) {
            alert(
                error.response?.data?.message ||
                error.response?.data?.error ||
                "Could not update branch medicine"
            );
        }
    };

    const handleDelete = async (id) => {
        if (!canDelete) return;

        if (!window.confirm("Delete this medicine from the branch?")) return;

        try {
            await api.delete(`/branch-medicines/${id}`);

            setBranchMedicines(prev =>
                prev.filter(item => item.id !== id)
            );

            alert("Medicine removed from branch successfully");
        } catch (error) {
            alert(
                error.response?.data?.message ||
                error.response?.data?.error ||
                "Could not remove medicine from branch"
            );
        }
    };

    const filteredBranchMedicines = branchMedicines.filter(item =>
        `${item.branch?.branch_name || ""}
        ${item.medicine?.name || item.medicine?.medicine_name || ""}
        ${item.quantity}`
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
    );

    if (!canView) {
        return (
            <>
                <Navbar />
                <div className="p-8 text-center text-gray-600">
                    You are not authorized to view branch medicines.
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
                                Branch Medicine Management
                            </h2>
                        </div>

                        <div className="flex flex-col gap-3 sm:flex-row">
                            <input
                                value={searchTerm}
                                onChange={e => setSearchTerm(e.target.value)}
                                placeholder="Search branch medicines..."
                                className="w-full sm:w-64 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none"
                            />

                            {canAdd && (
                                <button
                                    onClick={() => {
                                        setEditingBranchMedicine(null);
                                        setAddingBranchMedicine(true);
                                    }}
                                    className="rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-teal-700"
                                >
                                    + Add Medicine
                                </button>
                            )}
                        </div>
                    </div>

                    {loading ? (
                        <p>Loading branch medicines...</p>
                    ) : addingBranchMedicine ? (
                        <BranchMedicineForm
                            onCancel={() => setAddingBranchMedicine(false)}
                            onSubmit={handleAdd}
                            title="Add Medicine to Branch"
                            buttonText="Add Medicine"
                        />
                    ) : editingBranchMedicine ? (
                        <BranchMedicineForm
                            branchMedicine={editingBranchMedicine}
                            onCancel={() => setEditingBranchMedicine(null)}
                            onSubmit={data =>
                                handleUpdate(editingBranchMedicine.id, data)
                            }
                            title="Edit Branch Medicine"
                            buttonText="Save Changes"
                        />
                    ) : (
                        <div className="overflow-x-auto rounded-lg bg-white shadow-sm">
                            <table className="w-full text-left text-sm">
                                <thead className="border-b border-gray-200 text-gray-600">
                                    <tr>
                                        <th className="px-6 py-4">Branch</th>
                                        <th className="px-6 py-4">Medicine</th>
                                        <th className="px-6 py-4">Quantity</th>

                                        {(canEdit || canDelete) && (
                                            <th className="px-6 py-4 text-right">
                                                Actions
                                            </th>
                                        )}
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100">
                                    {filteredBranchMedicines.map(item => (
                                        <tr key={item.id}>
                                            <td className="px-6 py-4 font-medium">
                                                {item.branch?.branch_name || "Unknown branch"}
                                            </td>

                                            <td className="px-6 py-4">
                                                {item.medicine?.name ||
                                                    item.medicine?.medicine_name ||
                                                    "Unknown medicine"}
                                            </td>

                                            <td className="px-6 py-4">
                                                <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-medium text-teal-700">
                                                    {item.quantity}
                                                </span>
                                            </td>

                                            {(canEdit || canDelete) && (
                                                <td className="px-6 py-4 text-right space-x-4">
                                                    {canEdit && (
                                                        <button
                                                            onClick={() =>
                                                                setEditingBranchMedicine(item)
                                                            }
                                                            className="text-teal-700 font-medium"
                                                        >
                                                            Edit
                                                        </button>
                                                    )}

                                                    {canDelete && (
                                                        <button
                                                            onClick={() =>
                                                                handleDelete(item.id)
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

                                    {filteredBranchMedicines.length === 0 && (
                                        <tr>
                                            <td
                                                colSpan={canEdit || canDelete ? 4 : 3}
                                                className="px-6 py-8 text-center text-gray-500"
                                            >
                                                No branch medicines found.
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

function BranchMedicineForm({
    branchMedicine,
    onCancel,
    onSubmit,
    title,
    buttonText
}) {
    const [data, setData] = useState({
        branch_id: branchMedicine?.branch_id || "",
        medicine_id: branchMedicine?.medicine_id || "",
        quantity: branchMedicine?.quantity ?? 0
    });

    const [branches, setBranches] = useState([]);
    const [medicines, setMedicines] = useState([]);

    const [loadingBranches, setLoadingBranches] = useState(true);
    const [loadingMedicines, setLoadingMedicines] = useState(true);

    useEffect(() => {
        const fetchBranches = async () => {
            try {
                const response = await api.get("/branches");
                setBranches(response.data.data || response.data);
            } catch (error) {
                console.error("FETCH BRANCHES ERROR:", error);
                alert(error.response?.data?.message || "Could not load branches");
            } finally {
                setLoadingBranches(false);
            }
        };

        fetchBranches();
    }, []);

    useEffect(() => {
        const fetchMedicines = async () => {
            try {
                const response = await api.get("/medicines");
                setMedicines(response.data.data || response.data);
            } catch (error) {
                console.error("FETCH MEDICINES ERROR:", error);
                alert(error.response?.data?.message || "Could not load medicines");
            } finally {
                setLoadingMedicines(false);
            }
        };

        fetchMedicines();
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!data.branch_id || !data.medicine_id) {
            alert("Please select a branch and a medicine");
            return;
        }

        if (
            data.quantity === "" ||
            !Number.isInteger(Number(data.quantity)) ||
            Number(data.quantity) < 0
        ) {
            alert("Quantity must be a valid non-negative number");
            return;
        }

        onSubmit({
            branch_id: Number(data.branch_id),
            medicine_id: Number(data.medicine_id),
            quantity: Number(data.quantity)
        });
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="max-w-2xl space-y-5 rounded-lg bg-white p-6 shadow-sm"
        >
            <h3 className="text-xl font-semibold">{title}</h3>

            <div>
                <label className="mb-2 block text-sm">Branch</label>

                <select
                    value={data.branch_id}
                    onChange={e =>
                        setData({ ...data, branch_id: e.target.value })
                    }
                    disabled={loadingBranches || !!branchMedicine}
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 outline-none"
                >
                    <option value="">
                        {loadingBranches ? "Loading branches..." : "Select branch"}
                    </option>

                    {branches.map(branch => (
                        <option
                            key={branch.branch_id}
                            value={branch.branch_id}
                        >
                            {branch.branch_name}
                        </option>
                    ))}
                </select>
            </div>

            <div>
                <label className="mb-2 block text-sm">Medicine</label>

                <select
                    value={data.medicine_id}
                    onChange={e =>
                        setData({ ...data, medicine_id: e.target.value })
                    }
                    disabled={loadingMedicines || !!branchMedicine}
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 outline-none"
                >
                    <option value="">
                        {loadingMedicines ? "Loading medicines..." : "Select medicine"}
                    </option>

                    {medicines.map(medicine => (
                        <option
                            key={medicine.medicine_id}
                            value={medicine.medicine_id}
                        >
                            {medicine.name || medicine.medicine_name}
                        </option>
                    ))}
                </select>
            </div>

            <div>
                <label className="mb-2 block text-sm">Quantity</label>

                <input
                    type="number"
                    min="0"
                    step="1"
                    value={data.quantity}
                    onChange={e =>
                        setData({ ...data, quantity: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none"
                    placeholder="Enter quantity"
                />
            </div>

            <div className="flex gap-3 pt-2">
                <button
                    type="submit"
                    disabled={loadingBranches || loadingMedicines}
                    className="rounded-lg bg-teal-600 px-5 py-2.5 text-sm text-white hover:bg-teal-700 disabled:opacity-50"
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

