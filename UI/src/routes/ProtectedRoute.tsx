import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";

// ✅ Proper Props Type
interface ProtectedRouteProps {
    children: ReactNode;
    role?: "admin" | "user";
}

const ProtectedRoute = ({ children, role }: ProtectedRouteProps) => {
    const token = localStorage.getItem("accessToken");

    // ✅ Safe parse
    let user: { id?: string; role?: "admin" | "user" } = {};
    try {
        user = JSON.parse(localStorage.getItem("user") || "{}");
    } catch {
        user = {};
    }

    // ❌ Not logged in
    if (!token) {
        return <Navigate to="/signin" replace />;
    }

    // ❌ Role not allowed
    if (role && user.role !== role) {
        return <Navigate to="/unauthorized" replace />;
    }

    // ✅ Allowed
    return <>{children}</>;
};

export default ProtectedRoute;