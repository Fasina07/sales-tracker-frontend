import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { loginUser } from "../api/authService.ts";

type LoginForm = {
    username: string;
    password: string;
};

export default function LoginPage() {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm<LoginForm>();

    const navigate = useNavigate();

    const onSubmit = async (data: LoginForm) => {
        try {
            const res = await loginUser(data);

            // Save token
            localStorage.setItem("token", res.data.token);

            toast.success("Login successful");

            navigate("/dashboard");
        } catch (err: any) {
            toast.error(err.response?.data || "Invalid username or password");
        }
    };

    return (
        <div className="container d-flex justify-content-center align-items-center vh-100">
            <div className="card shadow-lg rounded-0" style={{ width: "420px", borderRadius: "12px" }}>

                <div className="card-body p-4">

                    {/* Brand */}
                    <div className="text-center mb-3">
                        <h4 className="fw-bold mb-0">S-Infotech</h4>
                        <small className="text-muted">Sales Tracker</small>
                    </div>

                    <h5 className="text-center mb-3">Login</h5>
                    <form onSubmit={handleSubmit(onSubmit)}>

                        {/* Username */}
                        <div className="mb-3">
                            <input
                                placeholder="Username"
                                className={`form-control ${errors.username ? "is-invalid" : ""}`}
                                {...register("username", { required: "Username is required" })}
                            />
                            {errors.username && (
                                <div className="invalid-feedback">
                                    {errors.username.message}
                                </div>
                            )}
                        </div>

                        {/* Password */}
                        <div className="mb-3">
                            <input
                                type="password"
                                placeholder="Password"
                                className={`form-control ${errors.password ? "is-invalid" : ""}`}
                                {...register("password", { required: "Password is required" })}
                            />
                            {errors.password && (
                                <div className="invalid-feedback">
                                    {errors.password.message}
                                </div>
                            )}
                        </div>

                        {/* Submit */}
                        <button
                            className="btn btn-primary w-100 rounded-0"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? "Logging in..." : "Login"}
                        </button>

                    </form>

                    {/* Footer */}
                    <div className="text-center mt-3">
                        <small>
                            Don’t have an account?{" "}
                            <a href="/register">Register</a>
                        </small>
                    </div>

                </div>
            </div>
        </div>
    );
}