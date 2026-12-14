
import { Navigate, Outlet } from "react-router-dom";

function ProtectedRoute({ allowedRoles }) {
    const token = localStorage.getItem("accessToken");

    let user = null;

    try {
        user = JSON.parse(localStorage.getItem("user"));
    } catch (error) {
        user = null;
    }

    if (!token || !user) {
        return <Navigate to="/login" replace />;
    }

    const userRoles = user.roles || [];

    const hasPermission = allowedRoles.some(role =>
        userRoles.includes(role)
    );

    if (!hasPermission) {
        return <Navigate to="/" replace />;
    }

    return <Outlet />;
}

export default ProtectedRoute;
