import { useEffect, useState } from "react";
import Profile from "./SideBar";
import Navbar from "../Components/Navbar";
import api from "../services/api";

export default function UserTable() {
    const [users, setUsers] = useState([]);
    const [editingUser, setEditingUser] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(true);

    const fetchUsers = async () => {
        try {
            const response = await api.get("/users");
            setUsers(response.data);
        } catch (error) {
            alert(error.response?.data?.message || "Could not load customers");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this customer?")) return;

        try {
            await api.delete(`/users/${id}`);

            setUsers(previousUsers =>
                previousUsers.filter(user => user.user_id !== id)
            );

        } catch (error) {
            alert(error.response?.data?.message || "Could not delete customer");
        }
    };

    const handleUpdate = async (id, data) => {
        try {
            await api.put(`/users/${id}`, data);

            setUsers(previousUsers =>
                previousUsers.map(user =>
                    user.user_id === id
                        ? { ...user, ...data }
                        : user
                )
            );

            setEditingUser(null);

        } catch (error) {
            alert(error.response?.data?.message || "Could not update customer");
        }
    };

    const filteredUsers = users.filter(user =>
        `${user.first_name} ${user.last_name} ${user.email}`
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
                                Customer Management
                            </h2>
                        </div>

                        <input
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                            placeholder="Search customers..."
                            className="w-full sm:w-64 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none"
                        />
                    </div>

                    {loading ? (
                        <p>Loading customers...</p>
                    ) : editingUser ? (
                        <EditUserForm
                            user={editingUser}
                            onCancel={() => setEditingUser(null)}
                            onUpdate={handleUpdate}
                        />
                    ) : (
                        <div className="overflow-x-auto rounded-lg bg-white shadow-sm">
                            <table className="w-full text-left text-sm">
                                <thead className="border-b border-gray-200 text-gray-600">
                                    <tr>
                                        <th className="px-6 py-4">
                                            First Name
                                        </th>

                                        <th className="px-6 py-4">
                                            Last Name
                                        </th>

                                        <th className="px-6 py-4">
                                            Email
                                        </th>

                                        <th className="px-6 py-4 text-right">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100">
                                    {filteredUsers.map(user => (
                                        <tr key={user.user_id}>
                                            <td className="px-6 py-4">
                                                {user.first_name}
                                            </td>

                                            <td className="px-6 py-4">
                                                {user.last_name}
                                            </td>

                                            <td className="px-6 py-4">
                                                {user.email}
                                            </td>

                                            <td className="px-6 py-4 text-right space-x-4">
                                                <button
                                                    onClick={() => setEditingUser(user)}
                                                    className="text-teal-700 font-medium"
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    onClick={() => handleDelete(user.user_id)}
                                                    className="text-red-600 font-medium"
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))}

                                    {filteredUsers.length === 0 && (
                                        <tr>
                                            <td
                                                colSpan="4"
                                                className="px-6 py-8 text-center text-gray-500"
                                            >
                                                No customers found.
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

function EditUserForm({ user, onCancel, onUpdate }) {
    const [data, setData] = useState({
        first_name: user.first_name,
        last_name: user.last_name,
        email: user.email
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

        onUpdate(user.user_id, data);
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="max-w-2xl space-y-5 rounded-lg bg-white p-6 shadow-sm"
        >
            <h3 className="text-xl font-semibold">
                Edit Customer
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