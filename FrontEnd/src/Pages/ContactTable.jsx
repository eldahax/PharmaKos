import { useEffect, useState } from "react";
import Profile from "./SideBar";
import Navbar from "../Components/Navbar";
import api from "../services/api";

export default function ContactTable() {
    const [contacts, setContacts] = useState([]);
    const [editingContact, setEditingContact] = useState(null);
    const [addingContact, setAddingContact] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(true);

    const fetchContacts = async () => {
        try {
            const response = await api.get("/contacts");
            setContacts(response.data.data || response.data);
        } catch (error) {
            console.error("FETCH CONTACTS ERROR:", error);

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

    const handleAdd = async (data) => {
        try {
            await api.post("/contacts", data);

            await fetchContacts();
            setAddingContact(false);

            alert("Contact added successfully");
        } catch (error) {
            console.error("ADD CONTACT ERROR:", error);
            console.error("SERVER RESPONSE:", error.response?.data);

            alert(
                error.response?.data?.message ||
                error.response?.data?.error ||
                "Could not add contact"
            );
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this contact?")) return;

        try {
            await api.delete(`/contacts/${id}`);

            setContacts(prev =>
                prev.filter(contact => contact.contact_id !== id)
            );

            alert("Contact deleted successfully");
        } catch (error) {
            console.error("DELETE CONTACT ERROR:", error);

            alert(
                error.response?.data?.message ||
                "Could not delete contact"
            );
        }
    };

    const handleUpdate = async (id, data) => {
        try {
            await api.put(`/contacts/${id}`, data);

            await fetchContacts();
            setEditingContact(null);

            alert("Contact updated successfully");
        } catch (error) {
            console.error("UPDATE CONTACT ERROR:", error);

            alert(
                error.response?.data?.message ||
                "Could not update contact"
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

                        <div className="flex flex-col gap-3 sm:flex-row">

                            <input
                                value={searchTerm}
                                onChange={e => setSearchTerm(e.target.value)}
                                placeholder="Search contacts..."
                                className="w-full sm:w-64 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none"
                            />

                            <button
                                onClick={() => {
                                    setEditingContact(null);
                                    setAddingContact(true);
                                }}
                                className="rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-teal-700"
                            >
                                + Add Contact
                            </button>

                        </div>
                    </div>

                    {loading ? (

                        <p>Loading contacts...</p>

                    ) : addingContact ? (

                        <ContactForm
                            onCancel={() => setAddingContact(false)}
                            onSubmit={handleAdd}
                            title="Add Contact"
                            buttonText="Add Contact"
                        />

                    ) : editingContact ? (

                        <ContactForm
                            contact={editingContact}
                            onCancel={() => setEditingContact(null)}
                            onSubmit={(data) =>
                                handleUpdate(editingContact.contact_id, data)
                            }
                            title="Edit Contact"
                            buttonText="Save Changes"
                        />

                    ) : (

                        <div className="overflow-x-auto rounded-lg bg-white shadow-sm">

                            <table className="w-full text-left text-sm">

                                <thead className="border-b border-gray-200 text-gray-600">

                                    <tr>
                                        <th className="px-6 py-4">ID</th>
                                        <th className="px-6 py-4">Name</th>
                                        <th className="px-6 py-4">Email</th>
                                        <th className="px-6 py-4">Message</th>
                                        <th className="px-6 py-4 text-right">Actions</th>
                                    </tr>

                                </thead>

                                <tbody className="divide-y divide-gray-100">

                                    {filteredContacts.map(contact => (

                                        <tr key={contact.contact_id}>

                                            <td className="px-6 py-4">
                                                {contact.contact_id}
                                            </td>

                                            <td className="px-6 py-4">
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

                                            <td className="px-6 py-4 text-right space-x-4">

                                                <button
                                                    onClick={() => setEditingContact(contact)}
                                                    className="text-teal-700 font-medium"
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    onClick={() => handleDelete(contact.contact_id)}
                                                    className="text-red-600 font-medium"
                                                >
                                                    Delete
                                                </button>

                                            </td>

                                        </tr>

                                    ))}

                                    {filteredContacts.length === 0 && (

                                        <tr>
                                            <td
                                                colSpan="5"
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

function ContactForm({
    contact,
    onCancel,
    onSubmit,
    title,
    buttonText
}) {
    const [data, setData] = useState({
        name: contact?.name || "",
        email: contact?.email || "",
        message: contact?.message || ""
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        if (
            !data.name.trim() ||
            !data.email.trim() ||
            !data.message.trim()
        ) {
            alert("Please fill in all fields");
            return;
        }

        onSubmit({
            name: data.name.trim(),
            email: data.email.trim(),
            message: data.message.trim()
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
                    Name
                </label>

                <input
                    type="text"
                    value={data.name}
                    onChange={e =>
                        setData({ ...data, name: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none"
                    placeholder="Enter name"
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
                    placeholder="Enter email address"
                />
            </div>

            <div>
                <label className="mb-2 block text-sm">
                    Message
                </label>

                <textarea
                    value={data.message}
                    onChange={e =>
                        setData({ ...data, message: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none"
                    rows="4"
                    placeholder="Enter message"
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
