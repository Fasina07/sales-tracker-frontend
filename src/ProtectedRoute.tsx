import { Navigate } from "react-router-dom";
import type { JSX } from "react";
import { getUserFromToken } from "./authUtils.ts";

type Props = {
    children: JSX.Element;
    roles?: string[];
};

export default function ProtectedRoute({ children, roles }: Props) {
    const user = getUserFromToken();

    // Not logged in
    if (!user) {
        return <Navigate to="/login" replace />;
    }

    // Role check
    if (roles && !roles.includes(user.role)) {
        return <Navigate to="/dashboard" replace />;
    }

    return children;
}