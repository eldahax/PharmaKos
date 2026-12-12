import { Link, useLocation } from "react-router-dom";

const links = [
    { to: "/Users", label: "Users" },
    { to: "/customers", label: "Costumers" },
    { to: "/pharmacists", label: "Pharmacists" },
    { to: "/pharmacies", label: "Pharmacies" },
    { to: "/branches", label: "Branches" },
    { to: "/medicines", label: "Medicines" },
    { to: "/favorites", label: "Favorites" },
    { to: "/reports", label: "Reports" },
    { to: "/contacts", label: "Contacts" },
    { to: "/reminders", label: "Reminders" },
    { to: "/work-schedules", label: "Work Schedules" },

];

export default function Profile() {

    const user = {
        name: "Elda Haxhidauti",
        email: "elda@pharmakos.ks",
        avatar: "https://i.pinimg.com/736x/3c/fe/1f/3cfe1fde74fb12451b40a7547cb4ac86.jpg",
    };

    return (
        <aside className="w-full md:w-64 shrink-0 border-b md:border-b-0 md:border-r border-slate-200 bg-white p-5">
            <div className="flex flex-col items-center text-center border-b border-slate-100 pb-5 mb-5">
                <img
                    src={user.avatar}
                    alt={user.name}
                    className="h-30 w-30 rounded-full object-cover border border-teal-200 mb-3"
                />
                <p className="text-sm font-semibold text-slate-900">{user.name}</p>
                <p className="text-xs text-slate-500 mt-0.5">{user.email}</p>
            </div>

            <nav className="space-y-1">
                {links.map((item) => (
                    <Link
                        key={item.to}
                        to={item.to}
                        className="block rounded-xl px-3.5 py-2.5 text-sm font-medium transition
                            text-teal-800 font-semibold"
                    >
                        {item.label}
                    </Link>
                ))}
            </nav>
        </aside>
    );
}

