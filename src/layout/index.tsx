import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { getUserFromToken } from "../authUtils.ts";

type Props = {
    children: React.ReactNode;
};

const Layout = ({ children }: Props) => {
    const navigate = useNavigate();
    const user = getUserFromToken();

    const username = user?.sub; // from JWT subject
    const role = user?.role;

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    return (
        <div className="d-flex">

            {/* Sidebar */}
            <div className="sidebar bg-dark text-white p-3" style={{ width: "250px" }}>
                <h6>Sales Tracker - S Infotech</h6>
                <hr />

                <ul className="nav flex-column">

                    <li className="nav-item">
                        <NavLink
                            to="/dashboard"
                            className={({ isActive }) =>
                                `nav-link ${isActive ? "active bg-primary text-white" : "text-white"}`
                            }
                        >
                            Dashboard
                        </NavLink>
                    </li>

                    <li className="nav-item">
                        <NavLink
                            to="/orders"
                            className={({ isActive }) =>
                                `nav-link ${isActive ? "active bg-primary text-white" : "text-white"}`
                            }
                        >
                            Orders
                        </NavLink>
                    </li>

                    <li className="nav-item">
                        <NavLink
                            to="/reports"
                            className={({ isActive }) =>
                                `nav-link ${isActive ? "active bg-primary text-white" : "text-white"}`
                            }
                        >
                            Reports
                        </NavLink>
                    </li>

                    {role === "ADMIN" && (
                        <li className="nav-item">
                            <NavLink
                                to="/admin"
                                className={({ isActive }) =>
                                    `nav-link ${isActive ? "active bg-primary text-white" : "text-white"}`
                                }
                            >
                                Admin
                            </NavLink>
                        </li>
                    )}

                </ul>
            </div>

            {/* Main */}
            <div className="flex-grow-1">

                {/* Header */}
                <div className="d-flex justify-content-between align-items-center border-bottom p-3 bg-secondary-subtle shadow-sm">

                    <div></div>

                    <div className="d-flex align-items-center gap-3">
            <span className="h6 mb-0">
              {username || "Guest"}
            </span>

                        <button
                            className="btn btn-sm btn-danger"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    </div>

                </div>

                {/* Content */}
                {children}

            </div>
        </div>
    );
};

export default Layout;