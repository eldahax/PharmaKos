import { useEffect, useState } from "react";
import Profile from "./SideBar";
import Navbar from "../Components/Navbar";
import api from "../services/api";

export default function CustomerTable() {
    const [customers, setCustomers] = useState([]);
    const [editingCustomer, setEditingCustomer] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(true);

    const config = {
        headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
        }
    };

    const fetchCustomers = async () => {
        try {
            const response = await api.get("/customers", config);
            setCustomers(response.data);
        } catch (error) {
            alert(error.response?.data?.message || "Could not load customers");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCustomers();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this customer?")) return;

        try {
            await api.delete(`/customers/${id}`, config);

            setCustomers(customers.filter(
                customer => customer.customer_id !== id
            ));
        } catch (error) {
            alert(error.response?.data?.message || "Could not delete customer");
        }
    };

    const handleUpdate = async (id, data) => {
        try {
            await api.put(`/customers/${id}`, data, config);

            setCustomers(customers.map(customer =>
                customer.customer_id === id
                    ? { ...customer, ...data }
                    : customer
            ));

            setEditingCustomer(null);
        } catch (error) {
            alert(error.response?.data?.message || "Could not update customer");
        }
    };

    const filteredCustomers = customers.filter(customer =>
        `${customer.first_name} ${customer.last_name} ${customer.email}`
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
                    ) : editingCustomer ? (
                        <EditCustomerForm
                            customer={editingCustomer}
                            onCancel={() => setEditingCustomer(null)}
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
                                        <th className="px-6 py-4">Address</th>
                                        <th className="px-6 py-4 text-right">Actions</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100">
                                    {filteredCustomers.map(customer => (
                                        <tr key={customer.customer_id}>
                                            <td className="px-6 py-4">{customer.first_name}</td>
                                            <td className="px-6 py-4">{customer.last_name}</td>
                                            <td className="px-6 py-4">{customer.email}</td>
                                            <td className="px-6 py-4">{customer.address}</td>

                                            <td className="px-6 py-4 text-right space-x-4">
                                                <button
                                                    onClick={() => setEditingCustomer(customer)}
                                                    className="text-teal-700 font-medium"
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    onClick={() => handleDelete(customer.customer_id)}
                                                    className="text-red-600 font-medium"
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))}

                                    {filteredCustomers.length === 0 && (
                                        <tr>
                                            <td colSpan="5" className="px-6 py-8 text-center text-gray-500">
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
}function EditCustomerForm({ customer, onCancel, onUpdate }) {
    const [data, setData] = useState({
        first_name: customer.first_name || "",
        last_name: customer.last_name || "",
        email: customer.email || "",
        address: customer.address || ""
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        if (
            !data.first_name.trim() ||
            !data.last_name.trim() ||
            !data.email.trim() ||
            !data.address.trim()
        ) {
            alert("Please fill in all fields");
            return;
        }

        onUpdate(customer.customer_id, data);
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="max-w-2xl space-y-5 rounded-lg bg-white p-6 shadow-sm"
        >
            <h3 className="text-xl font-semibold">Edit Customer</h3>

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
                <label className="mb-2 block text-sm">Address</label>
                <input
                    value={data.address}
                    onChange={e => setData({ ...data, address: e.target.value })}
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