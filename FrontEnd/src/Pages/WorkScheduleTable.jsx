import { useEffect, useState } from "react";
import Profile from "./SideBar";
import Navbar from "../Components/Navbar";
import api from "../services/api";

export default function WorkScheduleTable() {
    const [schedules, setSchedules] = useState([]);
    const [branches, setBranches] = useState([]);
    const [editingSchedule, setEditingSchedule] = useState(null);
    const [addingSchedule, setAddingSchedule] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(true);

    const fetchSchedules = async () => {
        try {
            const response = await api.get("/work-schedules");
            setSchedules(response.data.data || response.data);
        } catch (error) {
            alert(error.response?.data?.message || "Could not load work schedules");
        } finally {
            setLoading(false);
        }
    };

    const fetchBranches = async () => {
        try {
            const response = await api.get("/branches");
            setBranches(response.data.data || response.data);
        } catch (error) {
            alert(error.response?.data?.message || "Could not load branches");
        }
    };

    useEffect(() => {
        fetchSchedules();
        fetchBranches();
    }, []);

    const handleAdd = async (data) => {
        try {
            await api.post("/work-schedules", data);
            await fetchSchedules();
            setAddingSchedule(false);
            alert("Work schedule added successfully");
        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Could not add work schedule"
            );
        }
    };

    const handleUpdate = async (id, data) => {
        try {
            await api.put(`/work-schedules/${id}`, data);
            await fetchSchedules();
            setEditingSchedule(null);
            alert("Work schedule updated successfully");
        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Could not update work schedule"
            );
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this work schedule?")) return;

        try {
            await api.delete(`/work-schedules/${id}`);

            setSchedules(prev =>
                prev.filter(schedule => schedule.schedule_id !== id)
            );

            alert("Work schedule deleted successfully");
        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Could not delete work schedule"
            );
        }
    };

    const filteredSchedules = schedules.filter(schedule => {
        const branch = branches.find(
            branch => branch.branch_id === schedule.branch_id
        );

        return `${schedule.day} ${branch?.branch_name || ""}`
            .toLowerCase()
            .includes(searchTerm.toLowerCase());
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
                                Administration
                            </p>
                            <h2 className="mt-1 text-2xl font-bold">
                                Work Schedule Management
                            </h2>
                        </div>

                        <div className="flex flex-col gap-3 sm:flex-row">
                            <input
                                value={searchTerm}
                                onChange={e => setSearchTerm(e.target.value)}
                                placeholder="Search schedules..."
                                className="w-full sm:w-64 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none"
                            />

                            <button
                                onClick={() => {
                                    setEditingSchedule(null);
                                    setAddingSchedule(true);
                                }}
                                className="rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-teal-700"
                            >
                                + Add Schedule
                            </button>
                        </div>
                    </div>

                    {loading ? (
                        <p>Loading work schedules...</p>
                    ) : addingSchedule ? (
                        <ScheduleForm
                            branches={branches}
                            onCancel={() => setAddingSchedule(false)}
                            onSubmit={handleAdd}
                            title="Add Work Schedule"
                            buttonText="Add Schedule"
                        />
                    ) : editingSchedule ? (
                        <ScheduleForm
                            schedule={editingSchedule}
                            branches={branches}
                            onCancel={() => setEditingSchedule(null)}
                            onSubmit={data =>
                                handleUpdate(editingSchedule.schedule_id, data)
                            }
                            title="Edit Work Schedule"
                            buttonText="Save Changes"
                        />
                    ) : (
                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

                            {filteredSchedules.map(schedule => {
                                const branch = branches.find(
                                    branch => branch.branch_id === schedule.branch_id
                                );

                                return (
                                    <div
                                        key={schedule.schedule_id}
                                        className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition"
                                    >
                                        <div className="mb-5 flex items-center justify-between">
                                            <div>
                                                <p className="text-sm text-gray-500">
                                                    Working Day
                                                </p>
                                                <h3 className="mt-1 text-xl font-bold text-slate-800">
                                                    {schedule.day}
                                                </h3>
                                            </div>

                                            <div className="rounded-full bg-teal-50 p-3 text-teal-700">
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    className="h-6 w-6"
                                                    fill="none"
                                                    viewBox="0 0 24 24"
                                                    stroke="currentColor"
                                                    strokeWidth="1.8"
                                                >
                                                    <circle cx="12" cy="12" r="9" />
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        d="M12 7v5l3 2"
                                                    />
                                                </svg>
                                            </div>
                                        </div>

                                        <div className="space-y-4 border-t border-gray-100 pt-5">
                                            <div className="flex justify-between gap-3">
                                                <span className="text-sm text-gray-500">
                                                    Opening Hour
                                                </span>
                                                <span className="font-medium text-slate-800">
                                                    {schedule.open_hour}
                                                </span>
                                            </div>

                                            <div className="flex justify-between gap-3">
                                                <span className="text-sm text-gray-500">
                                                    Closing Hour
                                                </span>
                                                <span className="font-medium text-slate-800">
                                                    {schedule.closing_hour}
                                                </span>
                                            </div>

                                            <div className="flex justify-between gap-3">
                                                <span className="text-sm text-gray-500">
                                                    Branch
                                                </span>
                                                <span className="font-medium text-slate-800 text-right">
                                                    {branch?.branch_name || `Branch ${schedule.branch_id}`}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="mt-6 flex justify-end gap-4 border-t border-gray-100 pt-4">
                                            <button
                                                onClick={() => setEditingSchedule(schedule)}
                                                className="font-medium text-teal-700 hover:text-teal-900"
                                            >
                                                Edit
                                            </button>

                                            <button
                                                onClick={() => handleDelete(schedule.schedule_id)}
                                                className="font-medium text-red-600 hover:text-red-800"
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </div>
                                );
                            })}

                            {filteredSchedules.length === 0 && (
                                <div className="col-span-full rounded-lg bg-white p-10 text-center text-gray-500 shadow-sm">
                                    No work schedules found.
                                </div>
                            )}
                        </div>
                    )}
                </main>
            </div>
        </>
    );
}

function ScheduleForm({ schedule, branches, onCancel, onSubmit, title, buttonText }) {
    const [data, setData] = useState({
        day: schedule?.day || "",
        open_hour: schedule?.open_hour?.slice(0, 5) || "",
        closing_hour: schedule?.closing_hour?.slice(0, 5) || "",
        branch_id: schedule?.branch_id || ""
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        if (data.open_hour >= data.closing_hour) {
            alert("Opening hour must be earlier than closing hour");
            return;
        }

        onSubmit({
            day: data.day,
            open_hour: data.open_hour,
            closing_hour: data.closing_hour,
            branch_id: Number(data.branch_id)
        });
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="max-w-2xl space-y-5 rounded-lg bg-white p-6 shadow-sm"
        >
            <h3 className="text-xl font-semibold">{title}</h3>

            <div>
                <label className="mb-2 block text-sm">
                    Day
                </label>

                <select
                    value={data.day}
                    onChange={e => setData({ ...data, day: e.target.value })}
                    required
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none"
                >
                    <option value="">Select day</option>
                    {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map(day => (
                        <option key={day} value={day}>
                            {day}
                        </option>
                    ))}
                </select>
            </div>

            <div>
                <label className="mb-2 block text-sm">
                    Opening Hour
                </label>

                <input
                    type="time"
                    value={data.open_hour}
                    onChange={e => setData({ ...data, open_hour: e.target.value })}
                    required
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none"
                />
            </div>

            <div>
                <label className="mb-2 block text-sm">
                    Closing Hour
                </label>

                <input
                    type="time"
                    value={data.closing_hour}
                    onChange={e => setData({ ...data, closing_hour: e.target.value })}
                    required
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none"
                />
            </div>

            <div>
                <label className="mb-2 block text-sm">
                    Branch
                </label>

                <select
                    value={data.branch_id}
                    onChange={e => setData({ ...data, branch_id: e.target.value })}
                    required
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none"
                >
                    <option value="">Select branch</option>

                    {branches.map(branch => (
                        <option key={branch.branch_id} value={branch.branch_id}>
                            {branch.branch_name}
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
