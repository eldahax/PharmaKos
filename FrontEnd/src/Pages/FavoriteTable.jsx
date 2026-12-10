import { useEffect, useState } from "react";
import Profile from "./SideBar";
import Navbar from "../Components/Navbar";
import api from "../services/api";

export default function FavoriteTable() {

    const [favorites, setFavorites] = useState([]);
    const [medicines, setMedicines] = useState([]);

    const [addingFavorite, setAddingFavorite] = useState(false);
    const [medicineId, setMedicineId] = useState("");

    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(true);

    const fetchFavorites = async () => {
        try {
            const response = await api.get("/favorites");

            setFavorites(response.data.data || response.data);
        } catch (error) {
            console.error("FETCH FAVORITES ERROR:", error);

            alert(
                error.response?.data?.message ||
                "Could not load favorites"
            );
        } finally {
            setLoading(false);
        }
    };

    const fetchMedicines = async () => {
        try {
            const response = await api.get("/medicines");

            setMedicines(response.data.data || response.data);
        } catch (error) {
            console.error("FETCH MEDICINES ERROR:", error);

            alert(
                error.response?.data?.message ||
                "Could not load medicines"
            );
        }
    };

    useEffect(() => {
        fetchFavorites();
        fetchMedicines();
    }, []);

    const handleAdd = async (e) => {
        e.preventDefault();

        if (!medicineId) {
            alert("Please select a medicine");
            return;
        }

        try {
            await api.post("/favorites", {
                medicine_id: Number(medicineId)
            });

            await fetchFavorites();

            setAddingFavorite(false);
            setMedicineId("");

            alert("Favorite added successfully");

        } catch (error) {
            console.error("ADD FAVORITE ERROR:", error);

            alert(
                error.response?.data?.message ||
                "Could not add favorite"
            );
        }
    };

    const handleDelete = async (user_id, medicine_id) => {

        if (!window.confirm("Delete this favorite?")) return;

        try {
            await api.delete(
                `/favorites/${user_id}/${medicine_id}`
            );

            setFavorites(prev =>
                prev.filter(favorite =>
                    !(
                        favorite.user_id === user_id &&
                        favorite.medicine_id === medicine_id
                    )
                )
            );

            alert("Favorite deleted successfully");

        } catch (error) {
            console.error("DELETE FAVORITE ERROR:", error);

            alert(
                error.response?.data?.message ||
                "Could not delete favorite"
            );
        }
    };

    const filteredFavorites = favorites.filter(favorite =>
        `${favorite.user_id} ${favorite.medicine_id}`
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
                                Favorite Management
                            </h2>
                        </div>

                        {!addingFavorite && (
                            <div className="flex flex-col gap-3 sm:flex-row">

                                <input
                                    value={searchTerm}
                                    onChange={e => setSearchTerm(e.target.value)}
                                    placeholder="Search favorites..."
                                    className="w-full sm:w-64 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none"
                                />

                                <button
                                    onClick={() => setAddingFavorite(true)}
                                    className="rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-teal-700"
                                >
                                    + Add Favorite
                                </button>

                            </div>
                        )}

                    </div>

                    {loading ? (

                        <p>Loading favorites...</p>

                    ) : addingFavorite ? (

                        <form
                            onSubmit={handleAdd}
                            className="max-w-2xl space-y-5 rounded-lg bg-white p-6 shadow-sm"
                        >

                            <h3 className="text-xl font-semibold">
                                Add Favorite
                            </h3>

                            <div>
                                <label className="mb-2 block text-sm">
                                    Select Medicine
                                </label>

                                <select
                                    value={medicineId}
                                    onChange={e => setMedicineId(e.target.value)}
                                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 outline-none"
                                >
                                    <option value="">
                                        Select medicine
                                    </option>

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

                            <p className="text-sm text-gray-500">
                                The favorite will be assigned to the currently logged-in user.
                            </p>

                            <div className="flex gap-3 pt-2">

                                <button
                                    type="submit"
                                    className="rounded-lg bg-teal-600 px-5 py-2.5 text-sm text-white hover:bg-teal-700"
                                >
                                    Add Favorite
                                </button>

                                <button
                                    type="button"
                                    onClick={() => {
                                        setAddingFavorite(false);
                                        setMedicineId("");
                                    }}
                                    className="rounded-lg bg-gray-100 px-5 py-2.5 text-sm text-gray-700 hover:bg-gray-200"
                                >
                                    Cancel
                                </button>

                            </div>

                        </form>

                    ) : (

                        <div className="overflow-x-auto rounded-lg bg-white shadow-sm">

                            <table className="w-full text-left text-sm">

                                <thead className="border-b border-gray-200 text-gray-600">

                                    <tr>
                                        <th className="px-6 py-4">
                                            User ID
                                        </th>

                                        <th className="px-6 py-4">
                                            Medicine ID
                                        </th>

                                        <th className="px-6 py-4 text-right">
                                            Actions
                                        </th>
                                    </tr>

                                </thead>

                                <tbody className="divide-y divide-gray-100">

                                    {filteredFavorites.map(favorite => (

                                        <tr
                                            key={`${favorite.user_id}-${favorite.medicine_id}`}
                                        >

                                            <td className="px-6 py-4">
                                                {favorite.user_id}
                                            </td>

                                            <td className="px-6 py-4">
                                                {favorite.medicine_id}
                                            </td>

                                            <td className="px-6 py-4 text-right">

                                                <button
                                                    onClick={() =>
                                                        handleDelete(
                                                            favorite.user_id,
                                                            favorite.medicine_id
                                                        )
                                                    }
                                                    className="text-red-600 font-medium hover:text-red-700"
                                                >
                                                    Delete
                                                </button>

                                            </td>

                                        </tr>

                                    ))}

                                    {filteredFavorites.length === 0 && (

                                        <tr>
                                            <td
                                                colSpan="3"
                                                className="px-6 py-8 text-center text-gray-500"
                                            >
                                                No favorites found.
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
