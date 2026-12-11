import { useEffect, useState } from "react";
import Profile from "./SideBar";
import Navbar from "../Components/Navbar";
import api from "../services/api";

export default function FavoriteTable() {

    const [favorites, setFavorites] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(true);

    const fetchFavorites = async () => {
        try {
            const response = await api.get("/favorites");

            const data = response.data;

            if (Array.isArray(data)) {
                setFavorites(data);
            } else if (Array.isArray(data.data)) {
                setFavorites(data.data);
            } else if (Array.isArray(data.favorites)) {
                setFavorites(data.favorites);
            } else {
                setFavorites([]);
            }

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

    useEffect(() => {
        fetchFavorites();
    }, []);

    const handleDelete = async (user_id, medicine_id) => {

        if (!window.confirm("Delete this favorite?")) return;

        try {
            await api.delete(
                `/favorites/${user_id}/${medicine_id}`
            );

            setFavorites(prev =>
                prev.filter(favorite =>
                    !(
                        Number(favorite.user_id) === Number(user_id) &&
                        Number(favorite.medicine_id) === Number(medicine_id)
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

    const filteredFavorites = favorites.filter(favorite => {

        const userName = `${favorite.user?.first_name || ""} ${favorite.user?.last_name || ""
            }`;

        const medicineName = favorite.medicine?.name || "";

        return `${userName} ${medicineName}`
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
                                User Responsibilities
                            </p>

                            <h2 className="mt-1 text-2xl font-bold">
                                Favorite Management
                            </h2>
                        </div>

                        <input
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                            placeholder="Search by user or medicine..."
                            className="w-full sm:w-64 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none"
                        />

                    </div>

                    {loading ? (

                        <p>Loading favorites...</p>

                    ) : (

                        <div className="overflow-x-auto rounded-lg bg-white shadow-sm">

                            <table className="w-full text-left text-sm">

                                <thead className="border-b border-gray-200 text-gray-600">

                                    <tr>
                                        <th className="px-6 py-4">
                                            User
                                        </th>

                                        <th className="px-6 py-4">
                                            Medicine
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

                                            <td className="px-6 py-4 font-medium">
                                                {favorite.user
                                                    ? `${favorite.user.first_name} ${favorite.user.last_name}`
                                                    : "User not found"}
                                            </td>

                                            <td className="px-6 py-4">
                                                {favorite.medicine?.name || "Medicine not found"}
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
