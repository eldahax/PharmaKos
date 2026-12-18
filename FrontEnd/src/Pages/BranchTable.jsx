import { useEffect, useState } from "react";
import Profile from "./SideBar";
import Navbar from "../Components/Navbar";
import api from "../services/api";

export default function BranchTable() {
    const [branches, setBranches] = useState([]);
    const [editingBranch, setEditingBranch] = useState(null);
    const [addingBranch, setAddingBranch] = useState(false);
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
    const canAdd = isAdmin || isPharmacy;
    const canEdit = isAdmin || isPharmacy;
    const canDelete = isAdmin || isPharmacy;

    const fetchBranches = async () => {
        try {
            const response = await api.get("/branches");
            setBranches(response.data.data || response.data);
        } catch (error) {
            console.error("FETCH BRANCHES ERROR:", error);
            alert(error.response?.data?.message || "Could not load branches");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (canView) {
            fetchBranches();
        } else {
            setLoading(false);
        }
    }, []);

    const handleAdd = async (data) => {
        if (!canAdd) return;

        try {
            await api.post("/branches", data);
            await fetchBranches();
            setAddingBranch(false);
            alert("Branch added successfully");
        } catch (error) {
            alert(
                error.response?.data?.message ||
                error.response?.data?.error ||
                "Could not add branch"
            );
        }
    };

    const handleDelete = async (id) => {
        if (!canDelete) return;

        if (!window.confirm("Delete this branch?")) return;

        try {
            await api.delete(`/branches/${id}`);

            setBranches(prev =>
                prev.filter(branch => branch.branch_id !== id)
            );

            alert("Branch deleted successfully");
        } catch (error) {
            alert(
                error.response?.data?.message ||
                error.response?.data?.error ||
                "Could not delete branch"
            );
        }
    };

    const handleUpdate = async (id, data) => {
        if (!canEdit) return;

        try {
            await api.put(`/branches/${id}`, data);
            await fetchBranches();
            setEditingBranch(null);
            alert("Branch updated successfully");
        } catch (error) {
            alert(
                error.response?.data?.message ||
                error.response?.data?.error ||
                "Could not update branch"
            );
        }
    };

    const filteredBranches = branches.filter(branch =>
        `${branch.branch_name} ${branch.license} ${branch.address} ${branch.phone_number} ${branch.pharmacy?.name || ""}`
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
    );

    if (!canView) {
        return (
            <>
                <Navbar />
                <div className="p-8 text-center text-gray-600">
                    You are not authorized to view branches.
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
                                Branch Management
                            </h2>
                        </div>

                        <div className="flex flex-col gap-3 sm:flex-row">
                            <input
                                value={searchTerm}
                                onChange={e => setSearchTerm(e.target.value)}
                                placeholder="Search branches..."
                                className="w-full sm:w-64 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none"
                            />

                            {canAdd && (
                                <button
                                    onClick={() => {
                                        setEditingBranch(null);
                                        setAddingBranch(true);
                                    }}
                                    className="rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-teal-700"
                                >
                                    + Add Branch
                                </button>
                            )}
                        </div>
                    </div>

                    {loading ? (
                        <p>Loading branches...</p>
                    ) : addingBranch ? (
                        <BranchForm
                            onCancel={() => setAddingBranch(false)}
                            onSubmit={handleAdd}
                            isPharmacy={isPharmacy}
                            title="Add Branch"
                            buttonText="Add Branch"
                        />
                    ) : editingBranch ? (
                        <BranchForm
                            branch={editingBranch}
                            isPharmacy={isPharmacy}
                            onCancel={() => setEditingBranch(null)}
                            onSubmit={data =>
                                handleUpdate(editingBranch.branch_id, data)
                            }
                            title="Edit Branch"
                            buttonText="Save Changes"
                        />
                    ) : (
                        <div className="overflow-x-auto rounded-lg bg-white shadow-sm">
                            <table className="w-full text-left text-sm">
                                <thead className="border-b border-gray-200 text-gray-600">
                                    <tr>
                                        <th className="px-6 py-4">Branch Name</th>
                                        <th className="px-6 py-4">License</th>

                                        {!isPharmacy && (
                                            <th className="px-6 py-4">Pharmacy</th>
                                        )}

                                        <th className="px-6 py-4">Address</th>
                                        <th className="px-6 py-4">Phone Number</th>
                                        <th className="px-6 py-4">Status</th>

                                        {(canEdit || canDelete) && (
                                            <th className="px-6 py-4 text-right">
                                                Actions
                                            </th>
                                        )}
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100">
                                    {filteredBranches.map(branch => (
                                        <tr key={branch.branch_id}>
                                            <td className="px-6 py-4 font-medium">
                                                {branch.branch_name}
                                            </td>

                                            <td className="px-6 py-4">
                                                {branch.license}
                                            </td>

                                            {!isPharmacy && (
                                                <td className="px-6 py-4">
                                                    {branch.pharmacy?.name || "No pharmacy"}
                                                </td>
                                            )}

                                            <td className="px-6 py-4">
                                                {branch.address}
                                            </td>

                                            <td className="px-6 py-4">
                                                {branch.phone_number}
                                            </td>

                                            <td className="px-6 py-4">
                                                <span className={
                                                    branch.is_active
                                                        ? "rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700"
                                                        : "rounded-full bg-red-100 px-3 py-1 text-xs font-medium text-red-600"
                                                }>
                                                    {branch.is_active ? "Active" : "Inactive"}
                                                </span>
                                            </td>

                                            {(canEdit || canDelete) && (
                                                <td className="px-6 py-4 text-right space-x-4">
                                                    {canEdit && (
                                                        <button
                                                            onClick={() => setEditingBranch(branch)}
                                                            className="text-teal-700 font-medium"
                                                        >
                                                            Edit
                                                        </button>
                                                    )}

                                                    {canDelete && (
                                                        <button
                                                            onClick={() =>
                                                                handleDelete(branch.branch_id)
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

                                    {filteredBranches.length === 0 && (
                                        <tr>
                                            <td
                                                colSpan={
                                                    (isPharmacy ? 5 : 6) +
                                                    (canEdit || canDelete ? 1 : 0)
                                                }
                                                className="px-6 py-8 text-center text-gray-500"
                                            >
                                                No branches found.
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

function BranchForm({
    branch,
    onCancel,
    onSubmit,
    isPharmacy,
    title,
    buttonText
}) {
    const [data, setData] = useState({
        branch_name: branch?.branch_name || "",
        is_active: branch?.is_active ?? false,
        address: branch?.address || "",
        phone_number: branch?.phone_number || "",
        pharmacy_id: branch?.pharmacy_id || ""
    });

    const [pharmacies, setPharmacies] = useState([]);
    const [loadingPharmacies, setLoadingPharmacies] = useState(false);

    useEffect(() => {
        if (isPharmacy) return;

        const fetchPharmacies = async () => {
            setLoadingPharmacies(true);

            try {
                const response = await api.get("/pharmacies");
                setPharmacies(response.data.data || response.data || []);
            } catch (error) {
                console.error("FETCH PHARMACIES ERROR:", error);
                alert(error.response?.data?.message || "Could not load pharmacies");
            } finally {
                setLoadingPharmacies(false);
            }
        };

        fetchPharmacies();
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (
            !data.branch_name.trim() ||
            !data.address.trim() ||
            !data.phone_number.trim()
        ) {
            alert("Please fill in all required fields");
            return;
        }

        if (!isPharmacy && !data.pharmacy_id) {
            alert("Please select a pharmacy");
            return;
        }

        const branchData = {
            branch_name: data.branch_name.trim(),
            is_active: data.is_active,
            address: data.address.trim(),
            phone_number: data.phone_number.trim()
        };

        if (!isPharmacy) {
            branchData.pharmacy_id = Number(data.pharmacy_id);
        }

        onSubmit(branchData);
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="max-w-2xl space-y-5 rounded-lg bg-white p-6 shadow-sm"
        >
            <h3 className="text-xl font-semibold">{title}</h3>

            <div>
                <label className="mb-2 block text-sm">Branch Name</label>

                <input
                    type="text"
                    value={data.branch_name}
                    onChange={e =>
                        setData({ ...data, branch_name: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none"
                    placeholder="Enter branch name"
                />
            </div>

            {!isPharmacy && (
                <div>
                    <label className="mb-2 block text-sm">Pharmacy</label>

                    <select
                        value={data.pharmacy_id}
                        onChange={e =>
                            setData({ ...data, pharmacy_id: e.target.value })
                        }
                        disabled={loadingPharmacies}
                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 outline-none"
                    >
                        <option value="">
                            {loadingPharmacies
                                ? "Loading pharmacies..."
                                : "Select pharmacy"}
                        </option>

                        {pharmacies.map(pharmacy => (
                            <option
                                key={pharmacy.license_id}
                                value={pharmacy.license_id}
                            >
                                {pharmacy.name}
                            </option>
                        ))}
                    </select>
                </div>
            )}

            <div>
                <label className="mb-2 block text-sm">Address</label>

                <input
                    type="text"
                    value={data.address}
                    onChange={e =>
                        setData({ ...data, address: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none"
                    placeholder="Enter address"
                />
            </div>

            <div>
                <label className="mb-2 block text-sm">Phone Number</label>

                <input
                    type="tel"
                    value={data.phone_number}
                    onChange={e =>
                        setData({ ...data, phone_number: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none"
                    placeholder="+383 44 000 000"
                />
            </div>

            <div>
                <label className="mb-2 block text-sm">Status</label>

                <select
                    value={String(data.is_active)}
                    onChange={e =>
                        setData({
                            ...data,
                            is_active: e.target.value === "true"
                        })
                    }
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 outline-none"
                >
                    <option value="false">Inactive</option>
                    <option value="true">Active</option>
                </select>
            </div>

            <div className="flex gap-3 pt-2">
                <button
                    type="submit"
                    disabled={loadingPharmacies}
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
