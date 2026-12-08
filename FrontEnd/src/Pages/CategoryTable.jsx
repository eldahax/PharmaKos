import { useEffect, useState } from "react";
import Profile from "./SideBar";
import Navbar from "../Components/Navbar";
import api from "../services/api";

export default function CategoryTable() {
    const [categories, setCategories] = useState([]);
    const [editingCategory, setEditingCategory] = useState(null);
    const [addingCategory, setAddingCategory] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(true);

    const fetchCategories = async () => {
        try {
            const response = await api.get("/categories");
            setCategories(response.data.data || response.data);
        } catch (error) {
            console.error("FETCH CATEGORY ERROR:", error);
            alert(error.response?.data?.message || "Could not load categories");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);


    const handleAdd = async (data) => {
        try {
            const response = await api.post("/categories", data);

            console.log("CATEGORY ADDED:", response.data);

            await fetchCategories();
            setAddingCategory(false);

            alert("Category added successfully");
        } catch (error) {
            console.error("ADD CATEGORY ERROR:", error);
            console.error("SERVER RESPONSE:", error.response?.data);
            console.error("STATUS:", error.response?.status);

            alert(
                error.response?.data?.message ||
                error.response?.data?.error ||
                error.message ||
                "Could not add category"
            );
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this category?")) return;

        try {
            await api.delete(`/categories/${id}`);

            setCategories(prev =>
                prev.filter(category => category.id !== id)
            );

            alert("Category deleted successfully");
        } catch (error) {
            console.error("DELETE CATEGORY ERROR:", error);
            console.error("SERVER RESPONSE:", error.response?.data);

            alert(
                error.response?.data?.message ||
                error.response?.data?.error ||
                "Could not delete category"
            );
        }
    };


    const handleUpdate = async (id, data) => {
        try {
            await api.put(`/categories/${id}`, data);

            setCategories(prev =>
                prev.map(category =>
                    category.id === id
                        ? { ...category, ...data }
                        : category
                )
            );

            setEditingCategory(null);

            alert("Category updated successfully");
        } catch (error) {
            console.error("UPDATE CATEGORY ERROR:", error);
            console.error("SERVER RESPONSE:", error.response?.data);

            alert(
                error.response?.data?.message ||
                error.response?.data?.error ||
                "Could not update category"
            );
        }
    };

    const filteredCategories = categories.filter(category =>
        `${category.name} ${category.description}`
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
                                Category Management
                            </h2>
                        </div>

                        <div className="flex flex-col gap-3 sm:flex-row">

                            <input
                                value={searchTerm}
                                onChange={e => setSearchTerm(e.target.value)}
                                placeholder="Search categories..."
                                className="w-full sm:w-64 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none"
                            />

                            <button
                                onClick={() => {
                                    setEditingCategory(null);
                                    setAddingCategory(true);
                                }}
                                className="rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-teal-700"
                            >
                                + Add Category
                            </button>

                        </div>
                    </div>

                    {loading ? (
                        <p>Loading categories...</p>

                    ) : addingCategory ? (

                        <AddCategoryForm
                            onCancel={() => setAddingCategory(false)}
                            onAdd={handleAdd}
                        />

                    ) : editingCategory ? (

                        <EditCategoryForm
                            category={editingCategory}
                            onCancel={() => setEditingCategory(null)}
                            onUpdate={handleUpdate}
                        />

                    ) : (

                        <div className="overflow-x-auto rounded-lg bg-white shadow-sm">

                            <table className="w-full text-left text-sm">

                                <thead className="border-b border-gray-200 text-gray-600">
                                    <tr>
                                        <th className="px-6 py-4">
                                            Category Name
                                        </th>

                                        <th className="px-6 py-4">
                                            Description
                                        </th>

                                        <th className="px-6 py-4 text-right">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100">

                                    {filteredCategories.map(category => (

                                        <tr key={category.id}>

                                            <td className="px-6 py-4">
                                                {category.name}
                                            </td>

                                            <td className="px-6 py-4">
                                                {category.description}
                                            </td>

                                            <td className="px-6 py-4 text-right space-x-4">

                                                <button
                                                    onClick={() => setEditingCategory(category)}
                                                    className="text-teal-700 font-medium"
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    onClick={() => handleDelete(category.id)}
                                                    className="text-red-600 font-medium"
                                                >
                                                    Delete
                                                </button>

                                            </td>
                                        </tr>

                                    ))}

                                    {filteredCategories.length === 0 && (
                                        <tr>
                                            <td
                                                colSpan="3"
                                                className="px-6 py-8 text-center text-gray-500"
                                            >
                                                No categories found.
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



function AddCategoryForm({ onCancel, onAdd }) {

    const [data, setData] = useState({
        name: "",
        description: ""
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!data.name.trim() || !data.description.trim()) {
            alert("Please fill in all fields");
            return;
        }

        onAdd({
            name: data.name.trim(),
            description: data.description.trim()
        });
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="max-w-2xl space-y-5 rounded-lg bg-white p-6 shadow-sm"
        >

            <h3 className="text-xl font-semibold">
                Add Category
            </h3>

            <div>
                <label className="mb-2 block text-sm">
                    Category Name
                </label>

                <input
                    value={data.name}
                    onChange={e =>
                        setData({ ...data, name: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none"
                    placeholder="Enter category name"
                />
            </div>

            <div>
                <label className="mb-2 block text-sm">
                    Description
                </label>

                <textarea
                    value={data.description}
                    onChange={e =>
                        setData({ ...data, description: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none"
                    rows="3"
                    placeholder="Enter category description"
                />
            </div>

            <div className="flex gap-3 pt-2">

                <button
                    type="submit"
                    className="rounded-lg bg-teal-600 px-5 py-2.5 text-sm text-white"
                >
                    Add Category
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



function EditCategoryForm({ category, onCancel, onUpdate }) {

    const [data, setData] = useState({
        name: category.name || "",
        description: category.description || ""
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!data.name.trim() || !data.description.trim()) {
            alert("Please fill in all fields");
            return;
        }

        onUpdate(category.id, {
            name: data.name.trim(),
            description: data.description.trim()
        });
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="max-w-2xl space-y-5 rounded-lg bg-white p-6 shadow-sm"
        >

            <h3 className="text-xl font-semibold">
                Edit Category
            </h3>

            <div>
                <label className="mb-2 block text-sm">
                    Category Name
                </label>

                <input
                    value={data.name}
                    onChange={e =>
                        setData({ ...data, name: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none"
                />
            </div>

            <div>
                <label className="mb-2 block text-sm">
                    Description
                </label>

                <textarea
                    value={data.description}
                    onChange={e =>
                        setData({ ...data, description: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none"
                    rows="3"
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
