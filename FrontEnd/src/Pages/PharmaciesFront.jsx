import { useEffect, useState } from "react";
import { MapPin, Pill, Search, AlertCircle } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import api from "../services/api";

function Pharmacies() {
    const [pharmacies, setPharmacies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");

    useEffect(() => {
        fetchPharmacies();
    }, []);

    const fetchPharmacies = async () => {
        try {
            const response = await api.get("/pharmacies");
            const data = response.data;

            setPharmacies(
                Array.isArray(data) ? data :
                    data.pharmacies || data.data || []
            );
        } catch (error) {
            console.error(error);
            setError("Failed to load pharmacies. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const getLocation = (location) => {
        if (!location) {
            return { city: "Location not specified", neighborhood: "" };
        }

        const parts = location.split(",");

        return {
            city: parts[0].trim(),
            neighborhood: parts.slice(1).join(", ").trim()
        };
    };

    const filteredPharmacies = pharmacies.filter((pharmacy) => {
        const location = getLocation(pharmacy.location);
        const searchText = search.toLowerCase();

        return (
            pharmacy.name?.toLowerCase().includes(searchText) ||
            location.city.toLowerCase().includes(searchText) ||
            location.neighborhood.toLowerCase().includes(searchText)
        );
    });

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <Navbar />

            <main className="flex-1 mt-15">

                <section className="relative overflow-hidden bg-gradient">

                    <div className="absolute -top-24 -right-20 w-80 h-80 bg-green-800/10 rounded-full blur-3xl"></div>
                    <div className="absolute -bottom-32 left-1/3 w-96 h-96 bg-teal-300/10 rounded-full blur-3xl"></div>

                    <div className="relative max-w-7xl mx-auto flex items-center justify-between gap-10">

                        <div className="max-w-2xl">

                            <h1 className="text-4xl md:text-6xl font-bold text-black leading-tight mb-6">
                                Find Your
                                <span className="block text-green-800">
                                    Nearest Pharmacy
                                </span>
                            </h1>

                            <p className="text-green-50/80 text-base md:text-lg leading-relaxed mb-9 max-w-xl">
                                Discover pharmacies across different cities and neighborhoods.
                                Explore their locations and find the pharmacy that is right for you.
                            </p>

                            <div className="flex items-center gap-3 bg-white rounded-2xl px-5 h-16 max-w-xl shadow-2xl shadow-black/20">
                                <Search className="text-green-800 shrink-0" size={23} />

                                <input
                                    type="text"
                                    placeholder="Search by pharmacy name, city or neighborhood..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    className="w-full outline-none text-slate-700 placeholder:text-slate-400 bg-transparent text-sm md:text-base"
                                />
                            </div>

                            <div className="flex flex-wrap items-center gap-6 mt-7 text-black/80">
                                <div className="flex items-center gap-2">
                                    <MapPin size={17} className="text-green-500" />
                                    Different locations
                                </div>

                                <div className="flex items-center gap-2">
                                    <Pill size={17} className="text-green-500" />
                                    Pharmacy directory
                                </div>
                            </div>

                        </div>

                        <div className="hidden md:flex items-center justify-center relative">
                            <div className="w-64 h-64 lg:w-80 lg:h-80 rounded-full border border-white/15 bg-white/5 flex items-center justify-center">
                                <div className="w-52 h-52 lg:w-64 lg:h-64 rounded-full bg-white/10 border border-white/20 flex items-center justify-center shadow-2xl">
                                    <Pill size={125} strokeWidth={1.1} className="text-green-700" />
                                </div>
                            </div>

                            <div className="absolute top-8 right-0 bg-white rounded-xl p-3 shadow-xl">
                                <MapPin size={27} className="text-green-700" />
                            </div>
                        </div>

                    </div>
                </section>

                <section className="max-w-8xl mx-auto px-6 md:px-12 lg:px-24 py-14 w-full">

                    <div className="mb-9">
                        <h2 className="text-2xl md:text-3xl font-bold text-cyan-950">
                            Our Pharmacies
                        </h2>

                        <p className="text-slate-500 mt-2">
                            Browse through our pharmacy locations.
                        </p>
                    </div>

                    {loading && (
                        <div className="flex justify-center items-center py-24">
                            <p className="text-slate-500">
                                Loading pharmacies...
                            </p>
                        </div>
                    )}

                    {!loading && error && (
                        <div className="bg-white border border-red-100 rounded-xl p-8 flex items-center justify-center gap-3 text-red-600">
                            <AlertCircle size={21} />
                            {error}
                        </div>
                    )}

                    {!loading && !error && filteredPharmacies.length === 0 && (
                        <div className="bg-white border border-slate-200 rounded-xl py-20 text-center">
                            <Pill size={40} className="mx-auto text-slate-300 mb-4" />

                            <h3 className="text-xl font-semibold text-cyan-950">
                                No pharmacies found
                            </h3>

                            <p className="text-slate-500 mt-2">
                                Try searching with another pharmacy name or location.
                            </p>
                        </div>
                    )}

                    {!loading && !error && filteredPharmacies.length > 0 && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                            {filteredPharmacies.map((pharmacy) => {
                                const location = getLocation(pharmacy.location);

                                return (
                                    <div
                                        key={pharmacy.license_id}
                                        className="bg-white rounded-2xl p-3 hover:shadow-lg hover:border-green-200 hover:-translate-y-1 transition-all duration-300"
                                    >
                                        <div className="flex items-center justify-between mb-6">
                                            <div className="w-25 h-25 rounded-xl flex items-center justify-center overflow-hidden bg-green-50 text-green-700">
                                                {pharmacy.logo ? (
                                                    <img
                                                        src={pharmacy.logo}
                                                        alt={pharmacy.name}
                                                        className="w-full h-full object-cover"
                                                    />
                                                ) : (
                                                    <Pill size={27} />
                                                )}
                                            </div>
                                        </div>

                                        <h3 className="text-xl font-bold text-cyan-950 mb-3">
                                            {pharmacy.name}
                                        </h3>

                                        <span className="inline-block text-green-700 px-3 py-1.5 rounded-lg text-sm font-semibold">
                                            Pharmacy
                                        </span>

                                        <div className="border-t border-slate-100 my-6"></div>

                                        <div className="mb-5">
                                            <p className="text-xs uppercase tracking-wider font-semibold text-slate-400 mb-2">
                                                Location
                                            </p>

                                            <div className="flex items-center gap-2 text-sm text-slate-600">
                                                <MapPin size={17} className="text-green-700 shrink-0" />
                                                <span>{location.city}</span>
                                            </div>

                                            {location.neighborhood && (
                                                <p className="text-sm text-slate-600 mt-2 ml-6">
                                                    {location.neighborhood}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}

                        </div>
                    )}

                </section>
            </main>

            <Footer />
        </div>
    );
}

export default Pharmacies;