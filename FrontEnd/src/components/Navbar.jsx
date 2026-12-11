import { Link, useNavigate } from "react-router-dom";
import { Pill } from "lucide-react";
import { useState } from "react";

function Navbar() {
    const navigate = useNavigate();
    const [isLoggedIn, setIsLoggedIn] = useState(
        !!localStorage.getItem("accessToken")
    );

    const handleLogout = () => {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("user");
        localStorage.removeItem("refresh");
                localStorage.removeItem("token");


        setIsLoggedIn(false);
        navigate("/landing");
    };

    return (
<nav className="sticky top-0 z-50 border-b border-slate-100 bg-white">            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

                <Link to="/" className="flex items-center gap-2">
                    <div className="p-2 text-teal-600">
                        <Pill size={30} />
                    </div>
                    <span className="text-xl font-bold tracking-widest uppercase">
                        PharmaKos
                    </span>
                </Link>

                <div className="hidden items-center gap-8 md:flex uppercase">
                    <Link to="/home" className="text-slate-600 hover:text-teal-700">
                        Home
                    </Link>

                    <Link to="/pharmacies-front" className="text-slate-600 hover:text-teal-700">
                        Pharmacies
                    </Link>

                    <Link to="/about" className="text-slate-600 hover:text-teal-700">
                        About
                    </Link>

                    <Link to="/contact" className="text-slate-600 hover:text-teal-700">
                        Contact
                    </Link>
                </div>

                <div className="flex items-center gap-3 uppercase">
                    {isLoggedIn ? (
                        <>
                            <Link
                                to="/users"
                                className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-teal-700"
                            >
                                Profile
                            </Link>

                            <button
                                onClick={handleLogout}
                                className="flex items-center gap-2 rounded-lg bg-teal-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-teal-700"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link
                                to="/landing"
                                className="hidden text-sm font-medium text-slate-600 hover:text-teal-700 sm:block"
                            >
                                Login
                            </Link>

                            <Link
                                to="/landing"
                                className="rounded-lg bg-teal-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-teal-700"
                            >
                                Get Started
                            </Link>
                        </>
                    )}
                </div>

            </div>
        </nav>
    );
}

export default Navbar;