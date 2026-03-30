import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";

// ✅ Define props type
interface ProtectedRouteProps {
    children: ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
    // 🔐 Get token (adjust based on your storage)
    const token = localStorage.getItem("accessToken");

    // ⏳ Optional: you can add loading check here if needed

    if (!token) {
        return <Navigate to="/signin" replace />;
    }

    return <>{children}</>;
};

export default ProtectedRoute;