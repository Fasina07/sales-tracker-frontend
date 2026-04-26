import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./layout";
import "./App.css";
import DashboardPage from "./pages/DashboardPage.tsx";
import AdminPage from "./pages/AdminPage.tsx";
import ReportsPage from "./pages/ReportsPage.tsx";
import OrdersPage from "./pages/OrdersPage.tsx";
import { ToastContainer } from "react-toastify";
import LoginPage from "./pages/LoginPage.tsx";
import RegisterPage from "./pages/RegisterPage.tsx";
import ProtectedRoute from "./ProtectedRoute.tsx";
import RootRedirect from "./RootRedirect.tsx";

const App = () => {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<RootRedirect />} />

                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />

                {/* USER + ADMIN */}
                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute roles={["USER", "ADMIN"]}>
                            <Layout><DashboardPage /></Layout>
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/orders"
                    element={
                        <ProtectedRoute roles={["USER", "ADMIN"]}>
                            <Layout><OrdersPage /></Layout>
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/reports"
                    element={
                        <ProtectedRoute roles={["USER", "ADMIN"]}>
                            <Layout><ReportsPage /></Layout>
                        </ProtectedRoute>
                    }
                />

                {/* ADMIN ONLY */}
                <Route
                    path="/admin"
                    element={
                        <ProtectedRoute roles={["ADMIN"]}>
                            <Layout><AdminPage /></Layout>
                        </ProtectedRoute>
                    }
                />

            </Routes>

            <ToastContainer />
        </Router>
    );
};

export default App;
