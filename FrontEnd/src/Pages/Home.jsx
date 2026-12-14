import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import { Pill } from "lucide-react";

function Home() {
    const [search, setSearch] = useState("");
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();

        if (!search.trim()) return;

        navigate("/pharmacies");
    };

    const categories = [
        "Pain Relief",
        "Cold & Flu",
        "Vitamins",
        "Skin Care",
        "Baby Care",
        "Diabetes"
    ];

    return (
        <div className="min-h-screen bg-white">
            <Navbar />

            <main>
                <section className="min-h-[600px] flex items-center">
                    <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2">
                        <div>
                            <p className="mb-4 font-medium text-teal-700">
                                Find pharmacies across Kosovo
                            </p>

                            <h1 className="text-4xl font-bold leading-tight text-slate-800 md:text-5xl">
                                Find the medicine you need,
                                <span className="text-teal-700"> closer to you.</span>
                            </h1>

                            <p className="mt-5 max-w-lg leading-7 text-slate-600">
                                Search for medicines, check their availability
                                and discover pharmacies near you.
                            </p>

                            <form
                                onSubmit={handleSearch}
                                className="mt-8 flex max-w-xl rounded-lg border border-gray-300 p-2"
                            >
                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Search medicine or pharmacy..."
                                    className="min-w-0 flex-1 px-3 outline-none"
                                />

                                <button className="rounded-md bg-teal-600 px-6 py-3 text-white hover:bg-teal-700">
                                    Search
                                </button>
                            </form>

                            <p className="mt-3 text-sm text-gray-500">
                                Find pharmacy information in one place.
                            </p>
                        </div>

                        <div className="flex h-full min-h-[400px] items-center justify-center">
                            <img
                                src="https://i.pinimg.com/736x/fd/8e/7a/fd8e7a327451afcc9f47d431195ee366.jpg"
                                alt="Pharmacy"
                                className="h-[420px] w-full object-contain"
                            />
                        </div>
                    </div>
                </section>

                <section className="flex min-h-[450px] items-center py-20 mt-10 mb-10">
                    <div className="mx-auto w-full max-w-7xl px-6">
                        <div className="max-w-2xl">
                            <h2 className="text-3xl font-bold text-slate-800">
                                Browse Medicine Categories
                            </h2>

                            <p className="mt-3 text-slate-600">
                                Find medicines by choosing the category you need.
                            </p>
                        </div>

                        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
                            {categories.map((category) => (
                                <div
                                    key={category}
                                    className="rounded-lg border border-gray-200 bg-white p-8 text-center text-slate-700"
                                >
                                    <h3 className="font-semibold">{category}</h3>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="py-20">
                    <div className="mx-auto grid min-h-[550px] w-full max-w-7xl grid-cols-1 items-stretch md:grid-cols-2">
                        <div className="flex flex-col justify-center px-6 py-12 md:px-16">
                            <h2 className="text-3xl font-bold text-slate-800">
                                Find pharmacies in one place
                            </h2>

                            <p className="mt-5 leading-7 text-slate-600">
                                PharmaKos helps you discover pharmacies across Kosovo
                                without having to search for them individually.
                                You can explore pharmacy locations and access
                                information about their services.
                            </p>

                            <p className="mt-4 leading-7 text-slate-600">
                                Search by location, explore pharmacy details and
                                find the information you need before visiting.
                            </p>

                            <Link
                                to="/pharmacies-front"
                                className="mt-7 inline-block w-fit rounded-md bg-teal-600 px-6 py-3 text-white hover:bg-teal-700"
                            >
                                Browse Pharmacies
                            </Link>
                        </div>

                        <div className="min-h-[400px]">
                            <img
                                src="https://i.pinimg.com/1200x/01/4a/aa/014aaa9df94fcb71ab7bc13e8291a117.jpg"
                                alt="Find pharmacies"
                                className="h-full w-full object-cover"
                            />
                        </div>
                    </div>
                </section>

                <section className=" py-24 mt-10 ">
                    <div className="mx-auto max-w-7xl px-6">
                        <div className="max-w-3xl">
                            <h2 className="text-3xl font-bold text-slate-800">
                                How PharmaKos Works
                            </h2>

                            <p className="mt-3 text-slate-600">
                                Finding a pharmacy and searching for medicines
                                is simple.
                            </p>
                        </div>

                        <div className="mt-12 grid gap-10 md:grid-cols-3">
                            <div>
                                <h3 className="text-xl font-semibold text-teal-700">
                                    01. Search
                                </h3>
                                <p className="mt-3 leading-7 text-slate-600">
                                    Enter the name of a medicine or pharmacy
                                    in the search field.
                                </p>
                            </div>

                            <div>
                                <h3 className="text-xl font-semibold text-teal-700">
                                    02. Explore
                                </h3>
                                <p className="mt-3 leading-7 text-slate-600">
                                    Browse pharmacies and view their available
                                    information.
                                </p>
                            </div>

                            <div>
                                <h3 className="text-xl font-semibold text-teal-700">
                                    03. Find
                                </h3>
                                <p className="mt-3 leading-7 text-slate-600">
                                    Choose a pharmacy and check its location
                                    and contact information.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="py-24">
                    <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2">
                        <div className="flex h-[300px] items-center justify-center border-3 rounded-[100%]  border-teal-50">
                            <Pill size={80} color="green" strokeWidth={1.5} />
                        </div>

                        <div>
                            <h2 className="text-3xl font-bold text-slate-800">
                                Are you a pharmacy owner?
                            </h2>

                            <p className="mt-5 leading-7 text-slate-600">
                                Join PharmaKos and make your pharmacy easier
                                to find. Register your pharmacy, manage its
                                information and keep medicine availability
                                up to date.
                            </p>

                            <div className="mt-7 flex flex-wrap gap-4">
                                <Link
                                    to="/pharmacy-register"
                                    className="rounded-md bg-teal-600 px-6 py-3 text-white hover:bg-teal-700"
                                >
                                    Register Your Pharmacy
                                </Link>

                                <Link
                                    to="/pharmacy-login"
                                    className="rounded-md border border-teal-600 px-6 py-3 text-teal-700 hover:bg-teal-50"
                                >
                                    Pharmacy Login
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="mt-20 py-20">
                    <div className="mx-auto max-w-4xl px-6 text-center">
                        <h2 className="text-3xl font-bold text-slate-800">
                            Find what you need with PharmaKos
                        </h2>

                        <p className="mt-4 leading-7 text-slate-600">
                            Explore pharmacies, search for medicines and
                            access pharmacy information from one place.
                        </p>

                        <Link
                            to="/pharmacies-front"
                            className="mt-7 inline-block rounded-md bg-teal-600 px-7 py-3 text-white hover:bg-teal-700"
                        >
                            Explore Pharmacies
                        </Link>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}

export default Home;