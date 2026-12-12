import { useEffect, useState } from "react";
import Profile from "./SideBar";
import Navbar from "../Components/Navbar";
import api from "../services/api";

export default function ContactTable() {
    const [contacts, setContacts] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(true);

    const fetchContacts = async () => {
        try {
            const response = await api.get("/contacts");

            const data = response.data;

            if (Array.isArray(data)) {
                setContacts(data);
            } else if (Array.isArray(data.data)) {
                setContacts(data.data);
            } else if (Array.isArray(data.contacts)) {
                setContacts(data.contacts);
            } else {
                setContacts([]);
            }

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Could not load contacts"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchContacts();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this contact?")) return;

        try {
            await api.delete(`/contacts/${id}`);

            setContacts(prev =>
                prev.filter(contact =>
                    Number(contact.contact_id) !== Number(id)
                )
            );

            alert("Contact deleted successfully");

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Could not delete contact"
            );
        }
    };

    const filteredContacts = contacts.filter(contact =>
        `${contact.contact_id} ${contact.name} ${contact.email} ${contact.message}`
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
                                Contact Management
                            </h2>
                        </div>

                        <input
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                            placeholder="Search contacts..."
                            className="w-full sm:w-64 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none"
                        />

                    </div>

                    {loading ? (

                        <p>Loading contacts...</p>

                    ) : (

                        <div className="overflow-x-auto rounded-lg bg-white shadow-sm">

                            <table className="w-full text-left text-sm">

                                <thead className="border-b border-gray-200 text-gray-600">

                                    <tr>
                                        <th className="px-6 py-4">Name</th>
                                        <th className="px-6 py-4">Email</th>
                                        <th className="px-6 py-4">Message</th>
                                        <th className="px-6 py-4 text-right">Actions</th>
                                    </tr>

                                </thead>

                                <tbody className="divide-y divide-gray-100">

                                    {filteredContacts.map(contact => (

                                        <tr key={contact.contact_id}>

                                            <td className="px-6 py-4 font-medium">
                                                {contact.name}
                                            </td>

                                            <td className="px-6 py-4">
                                                {contact.email}
                                            </td>

                                            <td className="px-6 py-4 max-w-xs">
                                                <p className="line-clamp-2">
                                                    {contact.message}
                                                </p>
                                            </td>

                                            <td className="px-6 py-4 text-right">

                                                <button
                                                    onClick={() =>
                                                        handleDelete(contact.contact_id)
                                                    }
                                                    className="text-red-600 font-medium hover:text-red-700"
                                                >
                                                    Delete
                                                </button>

                                            </td>

                                        </tr>

                                    ))}

                                    {filteredContacts.length === 0 && (

                                        <tr>
                                            <td
                                                colSpan="4"
                                                className="px-6 py-8 text-center text-gray-500"
                                            >
                                                No contacts found.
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
