import { Navigate } from "react-router-dom";
import { getUserFromToken } from "./authUtils.ts";

export default function RootRedirect() {
    const user = getUserFromToken();

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    return <Navigate to="/dashboard" replace />;
}