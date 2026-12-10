import { useEffect, useState } from "react";
import Profile from "./SideBar";
import Navbar from "../Components/Navbar";
import api from "../services/api";

export default function ReminderTable() {
    const [reminders, setReminders] = useState([]);
    const [editingReminder, setEditingReminder] = useState(null);
    const [addingReminder, setAddingReminder] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(true);

    const fetchReminders = async () => {
        try {
            const response = await api.get("/reminders");
            setReminders(response.data.data || response.data);
        } catch (error) {
            console.error("FETCH REMINDERS ERROR:", error);
            alert(
                error.response?.data?.message ||
                "Could not load reminders"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchReminders();
    }, []);

    const handleAdd = async (data) => {
        try {
            await api.post("/reminders", data);

            await fetchReminders();
            setAddingReminder(false);

            alert("Reminder added successfully");
        } catch (error) {
            console.error("ADD REMINDER ERROR:", error);
            console.error("SERVER RESPONSE:", error.response?.data);

            alert(
                error.response?.data?.message ||
                "Could not add reminder"
            );
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this reminder?")) return;

        try {
            await api.delete(`/reminders/${id}`);

            setReminders(prev =>
                prev.filter(reminder => reminder.id !== id)
            );

            alert("Reminder deleted successfully");
        } catch (error) {
            console.error("DELETE REMINDER ERROR:", error);

            alert(
                error.response?.data?.message ||
                "Could not delete reminder"
            );
        }
    };

    const handleUpdate = async (id, data) => {
        try {
            await api.put(`/reminders/${id}`, data);

            await fetchReminders();
            setEditingReminder(null);

            alert("Reminder updated successfully");
        } catch (error) {
            console.error("UPDATE REMINDER ERROR:", error);

            alert(
                error.response?.data?.message ||
                "Could not update reminder"
            );
        }
    };

    const filteredReminders = reminders.filter(reminder =>
        `${reminder.id} ${reminder.description} ${reminder.customer_id}`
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
                                User Responsibilities
                            </p>

                            <h2 className="mt-1 text-2xl font-bold">
                                Reminder Management
                            </h2>
                        </div>

                        <div className="flex flex-col gap-3 sm:flex-row">

                            <input
                                value={searchTerm}
                                onChange={e => setSearchTerm(e.target.value)}
                                placeholder="Search reminders..."
                                className="w-full sm:w-64 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none"
                            />

                            <button
                                onClick={() => {
                                    setEditingReminder(null);
                                    setAddingReminder(true);
                                }}
                                className="rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-teal-700"
                            >
                                + Add Reminder
                            </button>

                        </div>
                    </div>

                    {loading ? (
                        <p>Loading reminders...</p>
                    ) : addingReminder ? (

                        <ReminderForm
                            onCancel={() => setAddingReminder(false)}
                            onSubmit={handleAdd}
                            title="Add Reminder"
                            buttonText="Add Reminder"
                        />

                    ) : editingReminder ? (

                        <ReminderForm
                            reminder={editingReminder}
                            onCancel={() => setEditingReminder(null)}
                            onSubmit={(data) =>
                                handleUpdate(editingReminder.id, data)
                            }
                            title="Edit Reminder"
                            buttonText="Save Changes"
                        />

                    ) : (

                        <div className="overflow-x-auto rounded-lg bg-white shadow-sm">

                            <table className="w-full text-left text-sm">

                                <thead className="border-b border-gray-200 text-gray-600">
                                    <tr>
                                        <th className="px-6 py-4">ID</th>
                                        <th className="px-6 py-4">Description</th>
                                        <th className="px-6 py-4">Customer ID</th>
                                        <th className="px-6 py-4 text-right">Actions</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100">

                                    {filteredReminders.map(reminder => (
                                        <tr key={reminder.id}>

                                            <td className="px-6 py-4">
                                                {reminder.id}
                                            </td>

                                            <td className="px-6 py-4">
                                                {reminder.description}
                                            </td>

                                            <td className="px-6 py-4">
                                                {reminder.customer_id}
                                            </td>

                                            <td className="px-6 py-4 text-right space-x-4">

                                                <button
                                                    onClick={() =>
                                                        setEditingReminder(reminder)
                                                    }
                                                    className="text-teal-700 font-medium"
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    onClick={() =>
                                                        handleDelete(reminder.id)
                                                    }
                                                    className="text-red-600 font-medium"
                                                >
                                                    Delete
                                                </button>

                                            </td>
                                        </tr>
                                    ))}

                                    {filteredReminders.length === 0 && (
                                        <tr>
                                            <td
                                                colSpan="4"
                                                className="px-6 py-8 text-center text-gray-500"
                                            >
                                                No reminders found.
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

function ReminderForm({
    reminder,
    onCancel,
    onSubmit,
    title,
    buttonText
}) {
    const [description, setDescription] = useState(
        reminder?.description || ""
    );

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!description.trim()) {
            alert("Please enter a description");
            return;
        }

        onSubmit({
            description: description.trim()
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
                    Description
                </label>

                <textarea
                    value={description}
                    onChange={e => setDescription(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none"
                    rows="4"
                    placeholder="Enter reminder description"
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
