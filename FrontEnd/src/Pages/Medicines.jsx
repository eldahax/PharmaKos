import { useEffect, useState } from "react";
import { Pill, Search, Package, AlertCircle, Heart } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import api from "../services/api";

function Medicines() {
    const [medicines, setMedicines] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");

    const [favorites, setFavorites] = useState([]);
    const [favoriteLoading, setFavoriteLoading] = useState(null);

    useEffect(() => {
        getMedicines();
        getMyFavorites();
    }, []);

    const getMedicines = async () => {
        try {
            const response = await api.get("/medicines");
            const data = response.data;

            if (Array.isArray(data)) {
                setMedicines(data);
            } else if (Array.isArray(data.medicines)) {
                setMedicines(data.medicines);
            } else if (Array.isArray(data.data)) {
                setMedicines(data.data);
            } else {
                setMedicines([]);
            }
        } catch (error) {
            console.error("Error fetching medicines:", error);
            setError("Failed to load medicines. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const getMyFavorites = async () => {
        try {
            const response = await api.get("/favorites/my-favorites");
            const data = response.data;

            let favoriteList = [];

            if (Array.isArray(data)) {
                favoriteList = data;
            } else if (Array.isArray(data.favorites)) {
                favoriteList = data.favorites;
            } else if (Array.isArray(data.data)) {
                favoriteList = data.data;
            }

            setFavorites(
                favoriteList.map((favorite) =>
                    Number(favorite.medicine_id)
                )
            );
        } catch (error) {
            console.error("Error fetching favorites:", error);
        }
    };

    const toggleFavorite = async (medicine_id) => {
        const id = Number(medicine_id);

        try {
            setFavoriteLoading(id);

            const isFavorite = favorites.includes(id);

            if (isFavorite) {
                await api.delete(`/favorites/my-favorites/${id}`);

                setFavorites((prev) =>
                    prev.filter((favoriteId) => favoriteId !== id)
                );
            } else {
                await api.post("/favorites", {
                    medicine_id: id
                });

                setFavorites((prev) => [...prev, id]);
            }
        } catch (error) {
            console.error("Error updating favorite:", error);
            alert(
                error.response?.data?.message ||
                "Could not update favorites."
            );
        } finally {
            setFavoriteLoading(null);
        }
    };

    const filteredMedicines = medicines.filter((medicine) =>
        medicine.name?.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <Navbar />

            <main className="flex-1 mt-15">
                <section className="px-6 md:px-12 lg:px-24 py-14 md:py-16">
                    <div className="max-w-7xl mx-auto flex items-center justify-between">
                        <div className="max-w-2xl">
                            <span className="inline-flex items-center text-sm font-semibold tracking-wider mb-5">
                            </span>

                            <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-5">
                                Find the Right Medicine for You
                            </h1>

                            <p className="text-base md:text-lg leading-relaxed mb-8">
                                Explore our medicine catalog and discover
                                detailed information about available medicines.
                            </p>

                            <div className="flex items-center gap-3 bg-white rounded-xl px-5 h-14 max-w-xl shadow-lg">
                                <Search
                                    className="text-slate-400 shrink-0"
                                    size={21}
                                />

                                <input
                                    type="text"
                                    placeholder="Search medicines by name..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    className="w-full outline-none text-slate-700 placeholder:text-slate-400 bg-transparent"
                                />
                            </div>
                        </div>

                        <div className="hidden md:flex items-center justify-center w-48 h-48 rounded-full bg-white/10 text-green-700">
                            <Pill size={110} strokeWidth={1.2} />
                        </div>
                    </div>
                </section>

                <section className="max-w-8xl mx-auto px-6 md:px-12 lg:px-24 py-14 w-full">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-9">
                        <div>
                            <h2 className="text-2xl md:text-3xl font-bold text-cyan-950">
                                Our Medicines
                            </h2>

                            <p className="text-slate-500 mt-2">
                                Browse through our medicine collection.
                            </p>
                        </div>
                    </div>

                    {loading && (
                        <div className="flex justify-center items-center py-24">
                            <p className="text-slate-500">
                                Loading medicines...
                            </p>
                        </div>
                    )}

                    {!loading && error && (
                        <div className="bg-white border border-red-100 rounded-xl p-8 flex items-center justify-center gap-3 text-red-600">
                            <AlertCircle size={21} />
                            {error}
                        </div>
                    )}

                    {!loading && !error && filteredMedicines.length === 0 && (
                        <div className="bg-white border border-slate-200 rounded-xl py-20 text-center">
                            <Pill
                                size={40}
                                className="mx-auto text-slate-300 mb-4"
                            />

                            <h3 className="text-xl font-semibold text-cyan-950">
                                No medicines found
                            </h3>

                            <p className="text-slate-500 mt-2">
                                Try searching with another medicine name.
                            </p>
                        </div>
                    )}

                    {!loading && !error && filteredMedicines.length > 0 && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredMedicines.map((medicine) => (
                                <div
                                    key={medicine.medicine_id}
                                    className="bg-white rounded-2xl p-6 hover:shadow-lg hover:border-green-200 hover:-translate-y-1 transition-all duration-300"
                                >
                                    <div className="flex items-center justify-between mb-6">
                                        <div className="w-13 h-13 rounded-xl flex items-center justify-center text-green-700">
                                            <Pill size={27} />
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                toggleFavorite(medicine.medicine_id)
                                            }
                                            disabled={
                                                favoriteLoading ===
                                                Number(medicine.medicine_id)
                                            }
                                            className="p-2 rounded-full hover:bg-red-50 transition disabled:opacity-50"
                                            title={
                                                favorites.includes(
                                                    Number(medicine.medicine_id)
                                                )
                                                    ? "Remove from favorites"
                                                    : "Add to favorites"
                                            }
                                        >
                                            <Heart
                                                size={25}
                                                className={
                                                    favorites.includes(
                                                        Number(medicine.medicine_id)
                                                    )
                                                        ? "fill-red-500 text-red-500"
                                                        : "text-slate-400 hover:text-red-500"
                                                }
                                            />
                                        </button>
                                    </div>

                                    <h3 className="text-xl font-bold text-cyan-950 mb-3">
                                        {medicine.name}
                                    </h3>

                                    <span className="inline-block text-green-700 px-3 py-1.5 rounded-lg text-sm font-semibold">
                                        {medicine.miligrams} mg
                                    </span>

                                    <div className="border-t border-slate-100 my-6"></div>

                                    <div className="mb-5">
                                        <p className="text-xs uppercase tracking-wider font-semibold text-slate-400 mb-2">
                                            Description
                                        </p>

                                        <p className="text-sm text-slate-600 leading-relaxed min-h-12">
                                            {medicine.description}
                                        </p>
                                    </div>

                                    <div className="flex items-center gap-2 bg-green-50 text-green-800 rounded-lg px-4 py-3 text-sm">
                                        <Package size={17} />
                                        Category : {medicine.name}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>
            </main>

            <Footer />
        </div>
    );
}

export default Medicines;
