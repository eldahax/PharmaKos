
import { Link, useLocation } from "react-router-dom";

const links = [
   { to: "/profile", label: "Profile", roles: ["admin","customer","pharmacist","pharmacy"] },
    { to: "/Users", label: "Users", roles: ["admin"] },
    { to: "/customers", label: "Customers", roles: ["admin"] },
    { to: "/pharmacists", label: "Pharmacists", roles: ["admin", "pharmacy"] },
    { to: "/pharmacies", label: "Pharmacies", roles: ["admin"] },
    { to: "/branches", label: "Branches", roles: ["admin", "pharmacy"] },
    { to: "/medicines", label: "Medicines", roles: ["admin", "pharmacy"] },
    { to: "/favorites", label: "Favorites", roles: ["admin", "customer"] },
    { to: "/reports", label: "Reports", roles: ["admin", "customer"] },
    { to: "/contacts", label: "Contacts", roles: ["admin"] },
    { to: "/reminders", label: "Reminders", roles: ["admin", "customer"] },
    { to: "/workschedule", label: "Work Schedules", roles: ["admin", "pharmacy"] },
    { to: "/branchmedicine", label: "My Medicines", roles: ["admin", "pharmacy"] },
];

export default function Profile() {
    const location = useLocation();

    const storedUser = JSON.parse(localStorage.getItem("user") || "{}");

    const user = {
        name: `${storedUser.first_name || ""} ${storedUser.last_name || ""}`.trim(),
        email: storedUser.email || "",
        avatar: "https://i.pinimg.com/736x/3c/fe/1f/3cfe1fde74fb12451b40a7547cb4ac86.jpg",
        roles: storedUser.roles || []
    };

    const visibleLinks = links.filter(item =>
        item.roles.some(role => user.roles.includes(role))
    );

    return (
        <aside className="w-full md:w-64 shrink-0 border-b md:border-b-0 md:border-r border-slate-200 bg-white p-5">
            <div className="flex flex-col items-center text-center border-b border-slate-100 pb-5 mb-5">
                <img
                    src={user.avatar}
                    alt={user.name}
                    className="h-30 w-30 rounded-full object-cover border border-teal-200 mb-3"
                />

                <p className="text-sm font-semibold text-slate-900">
                    {user.name}
                </p>

                <p className="text-xs text-slate-500 mt-0.5">
                    {user.email}
                </p>
            </div>

            <nav className="space-y-1">
                {visibleLinks.map((item) => (
                    <Link
                        key={item.to}
                        to={item.to}
                        className={`block rounded-xl px-3.5 py-2.5 text-sm transition
                            ${
                                location.pathname.toLowerCase() === item.to.toLowerCase()
                                    ? "bg-teal-50 text-teal-800 font-semibold"
                                    : "text-slate-600 hover:bg-slate-50 hover:text-teal-800"
                            }`}
                    >
                        {item.label}
                    </Link>
                ))}
            </nav>
        </aside>
    );
}
