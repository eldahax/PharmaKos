import { useEffect, useState } from "react";
import Profile from "./SideBar";
import Navbar from "../Components/Navbar";
import api from "../services/api";

export default function ReportTable() {
    const [reports, setReports] = useState([]);
    const [medicines, setMedicines] = useState([]);
    const [editingReport, setEditingReport] = useState(null);
    const [addingReport, setAddingReport] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(true);

    const user = JSON.parse(localStorage.getItem("user") || "{}");
    const roles = (user.roles || []).map(role =>
        typeof role === "string" ? role.toLowerCase() : role.role_name?.toLowerCase()
    );

    const canAdd = roles.includes("customer");
    const canEdit = roles.includes("admin");
    const canDelete = roles.includes("admin");

    const fetchReports = async () => {
        try {
            const response = await api.get("/reports");
            const result = response.data.data || response.data;

            setReports(Array.isArray(result) ? result : []);
        } catch (error) {
            alert(error.response?.data?.message || "Could not load reports");
        } finally {
            setLoading(false);
        }
    };

    const fetchMedicines = async () => {
        try {
            const response = await api.get("/medicines");
            const result = response.data.data || response.data;

            setMedicines(Array.isArray(result) ? result : []);
        } catch (error) {
            alert(error.response?.data?.message || "Could not load medicines");
        }
    };

    useEffect(() => {
        fetchReports();
        fetchMedicines();
    }, []);

    const handleAdd = async (data) => {
        if (!canAdd) return;

        try {
            await api.post("/reports", data);

            await fetchReports();
            setAddingReport(false);

            alert("Report created successfully");
        } catch (error) {
            alert(error.response?.data?.message || "Could not create report");
        }
    };

    const handleDelete = async (id) => {
        if (!canDelete) return;

        if (!window.confirm("Delete this report?")) return;

        try {
            await api.delete(`/reports/${id}`);

            setReports(prev =>
                prev.filter(report => report.id !== id)
            );

            alert("Report deleted successfully");
        } catch (error) {
            alert(error.response?.data?.message || "Could not delete report");
        }
    };

    const handleUpdate = async (id, data) => {
        if (!canEdit) return;

        try {
            await api.put(`/reports/${id}`, data);

            await fetchReports();
            setEditingReport(null);

            alert("Report updated successfully");
        } catch (error) {
            alert(error.response?.data?.message || "Could not update report");
        }
    };

    const filteredReports = reports.filter(report => {
        const customerName = [
            report.customer?.user?.first_name || "",
            report.customer?.user?.last_name || ""
        ].join(" ");

        const medicineName = report.medicine?.name || "";

        return `
            ${medicineName}
            ${report.report_type}
            ${report.description}
            ${customerName}
        `.toLowerCase().includes(searchTerm.toLowerCase());
    });

    return (
        <>
            <Navbar />

            <div className="flex min-h-screen bg-slate-50 text-slate-900">
                <Profile />

                <main className="flex-1 p-6 sm:p-10">
                    <div className="mb-8 flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <p className="text-sm text-teal-700">
                                User Responsibilities
                            </p>

                            <h2 className="mt-1 text-2xl font-bold">
                                Report Management
                            </h2>
                        </div>

                        <div className="flex flex-col gap-3 sm:flex-row">
                            {!addingReport && !editingReport && (
                                <>
                                    <input
                                        value={searchTerm}
                                        onChange={e => setSearchTerm(e.target.value)}
                                        placeholder="Search reports..."
                                        className="w-full sm:w-64 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none"
                                    />

                                    {canAdd && (
                                        <button
                                            onClick={() => {
                                                setEditingReport(null);
                                                setAddingReport(true);
                                            }}
                                            className="rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-teal-700"
                                        >
                                            + Add Report
                                        </button>
                                    )}
                                </>
                            )}
                        </div>
                    </div>

                    {loading ? (
                        <p>Loading reports...</p>
                    ) : addingReport ? (
                        <ReportForm
                            medicines={medicines}
                            onCancel={() => setAddingReport(false)}
                            onSubmit={handleAdd}
                            title="Add Report"
                            buttonText="Create Report"
                        />
                    ) : editingReport ? (
                        <ReportForm
                            report={editingReport}
                            medicines={medicines}
                            onCancel={() => setEditingReport(null)}
                            onSubmit={data =>
                                handleUpdate(editingReport.id, data)
                            }
                            title="Edit Report"
                            buttonText="Save Changes"
                        />
                    ) : (
                        <div className="overflow-x-auto rounded-lg bg-white shadow-sm">
                            <table className="w-full text-left text-sm">
                                <thead className="border-b border-gray-200 text-gray-600">
                                    <tr>
                                        <th className="px-6 py-4">Name</th>
                                        <th className="px-6 py-4">Report</th>
                                        <th className="px-6 py-4">Description</th>
                                        <th className="px-6 py-4">Customer</th>

                                        {(canEdit || canDelete) && (
                                            <th className="px-6 py-4 text-right">
                                                Actions
                                            </th>
                                        )}
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100">
                                    {filteredReports.map(report => {
                                        const customerName = [
                                            report.customer?.user?.first_name,
                                            report.customer?.user?.last_name
                                        ].filter(Boolean).join(" ");

                                        return (
                                            <tr key={report.id}>
                                                <td className="px-6 py-4">
                                                    {report.medicine?.name || "N/A"}
                                                </td>

                                                <td className="px-6 py-4">
                                                    {report.report_type}
                                                </td>

                                                <td className="px-6 py-4">
                                                    {report.description}
                                                </td>

                                                <td className="px-6 py-4">
                                                    {customerName || "N/A"}
                                                </td>

                                                {(canEdit || canDelete) && (
                                                    <td className="px-6 py-4 text-right space-x-4">
                                                        {canEdit && (
                                                            <button
                                                                onClick={() => setEditingReport(report)}
                                                                className="text-teal-700 font-medium"
                                                            >
                                                                Edit
                                                            </button>
                                                        )}

                                                        {canDelete && (
                                                            <button
                                                                onClick={() => handleDelete(report.id)}
                                                                className="text-red-600 font-medium"
                                                            >
                                                                Delete
                                                            </button>
                                                        )}
                                                    </td>
                                                )}
                                            </tr>
                                        );
                                    })}

                                    {filteredReports.length === 0 && (
                                        <tr>
                                            <td
                                                colSpan={4 + (canEdit || canDelete ? 1 : 0)}
                                                className="px-6 py-8 text-center text-gray-500"
                                            >
                                                No reports found.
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

function ReportForm({
    report,
    medicines,
    onCancel,
    onSubmit,
    title,
    buttonText
}) {
    const [data, setData] = useState({
        report_type: report?.report_type || "",
        description: report?.description || "",
        medicine_id: report?.medicine_id
            ? String(report.medicine_id)
            : ""
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        if (
            !data.report_type.trim() ||
            !data.description.trim() ||
            !data.medicine_id
        ) {
            alert("Please fill in all fields");
            return;
        }

        onSubmit({
            report_type: data.report_type.trim(),
            description: data.description.trim(),
            medicine_id: Number(data.medicine_id)
        });
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="max-w-2xl space-y-5 rounded-lg bg-white p-6 shadow-sm"
        >
            <h3 className="text-xl font-semibold">{title}</h3>

            <div>
                <label className="mb-2 block text-sm">Report</label>
                <input
                    type="text"
                    value={data.report_type}
                    onChange={e => setData({
                        ...data,
                        report_type: e.target.value
                    })}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none"
                    placeholder="Enter report"
                    required
                />
            </div>

            <div>
                <label className="mb-2 block text-sm">Medicine</label>
                <select
                    value={data.medicine_id}
                    onChange={e => setData({
                        ...data,
                        medicine_id: e.target.value
                    })}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none"
                    required
                >
                    <option value="">Select medicine</option>

                    {medicines.map(medicine => (
                        <option
                            key={medicine.medicine_id}
                            value={medicine.medicine_id}
                        >
                            {medicine.name}
                        </option>
                    ))}
                </select>
            </div>

            <div>
                <label className="mb-2 block text-sm">Description</label>
                <textarea
                    value={data.description}
                    onChange={e => setData({
                        ...data,
                        description: e.target.value
                    })}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none"
                    rows="4"
                    placeholder="Enter report description"
                    required
                />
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
