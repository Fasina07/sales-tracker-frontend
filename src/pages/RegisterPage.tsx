import { useForm, useWatch } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { registerUser } from "../api/authService.ts";
import { Link } from "react-router-dom";

type RegisterForm = {
    fullName: string;
    username: string;
    password: string;
    confirmPassword: string;
};

export default function RegisterPage() {
    const {
        register,
        handleSubmit,
        control,
        formState: { errors }
    } = useForm<RegisterForm>();

    const navigate = useNavigate();

    const password = useWatch({
        control,
        name: "password"
    });

    const onSubmit = async (data: RegisterForm) => {
        try {
            await registerUser({ fullName: data.fullName, username: data.username, password: data.password });

            toast.success("Registered successfully");

            navigate("/login");
        } catch (err: any) {
            toast.error(err.response?.data || "Registration failed");
        }
    };

    return (

        <div className="bg-light vh-100 d-flex justify-content-center align-items-center">
            <div className="card rounded-0 shadow-lg" style={{ width: "420px", borderRadius: "12px" }}>

                <div className="card-body p-4">

                    {/* Brand */}
                    <div className="text-center mb-3">
                        <h4 className="fw-bold mb-0">S-Infotech</h4>
                        <small className="text-muted">Sales Tracker</small>
                    </div>

                    <h5 className="text-center mb-3">Register</h5>

                    <form onSubmit={handleSubmit(onSubmit)}>

                        {/* Full Name */}
                        <div className="mb-3">
                            <input
                                placeholder="Full Name"
                                className={`form-control ${errors.fullName ? "is-invalid" : ""}`}
                                {...register("fullName", { required: "Full name required" })}
                            />
                            {errors.fullName && (
                                <div className="invalid-feedback">
                                    {errors.fullName.message}
                                </div>
                            )}
                        </div>

                        {/* Username */}
                        <div className="mb-3">
                            <input
                                placeholder="Username"
                                className={`form-control ${errors.username ? "is-invalid" : ""}`}
                                {...register("username", { required: "Username required" })}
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
                                {...register("password", { required: "Password required" })}
                            />
                            {errors.password && (
                                <div className="invalid-feedback">
                                    {errors.password.message}
                                </div>
                            )}
                        </div>

                        {/* Confirm Password */}
                        <div className="mb-3">
                            <input
                                type="password"
                                placeholder="Confirm Password"
                                className={`form-control ${errors.confirmPassword ? "is-invalid" : ""}`}
                                {...register("confirmPassword", {
                                    validate: (value) =>
                                        value === password || "Passwords do not match"
                                })}
                            />
                            {errors.confirmPassword && (
                                <div className="invalid-feedback">
                                    {errors.confirmPassword.message}
                                </div>
                            )}
                        </div>

                        {/* Submit */}
                        <button className="btn btn-primary rounded-0 w-100">
                            Register
                        </button>

                    </form>

                    {/* Footer */}
                    <div className="text-center mt-3">
                        <small>
                            Already have an account?{" "}
                            <Link to="/login">Login</Link>
                        </small>
                    </div>

                </div>
            </div>
        </div>
    );
}