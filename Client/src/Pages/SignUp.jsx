import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AppContent } from "../Context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";

const SignUp = () => {
    const navigate = useNavigate();
    const { backendurl, fetchUserProfile, setisloggedin } = useContext(AppContent);

    const [isLogin, setIsLogin] = useState(true);
    const [showForgot, setShowForgot] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const handleChange = (e) =>
        setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            axios.defaults.withCredentials = true;

            if (!isLogin && !showForgot) {
                // Registration
                if (formData.password !== formData.confirmPassword) {
                    toast.error("Passwords do not match!");
                    return;
                }
                const { data } = await axios.post(`${backendurl}/api/auth/register`, {
                    name: formData.name,
                    email: formData.email,
                    password: formData.password,
                    confirmPassword: formData.confirmPassword,
                });

                if (data.success) {
                    toast.success("Registration successful! Please login.");
                    setIsLogin(true);
                    setFormData({ name: "", email: "", password: "", confirmPassword: "" });
                } else {
                    toast.error(data.message || "Registration failed");
                }
            } else if (isLogin) {
                // Login
                const { data } = await axios.post(`${backendurl}/api/auth/login`, {
                    email: formData.email,
                    password: formData.password,
                });

                if (data.success) {
                    toast.success("Login successful!");
                    setisloggedin(true);
                    await fetchUserProfile();
                    navigate("/"); // redirect to home page
                } else {
                    toast.error(data.message || "Login failed");
                }
            } else if (showForgot) {
                // Forgot password (simple alert for now, you can integrate your API)
                toast.info(`Password reset link sent to ${formData.email}`);
                setShowForgot(false);
            }
        } catch (err) {
            toast.error(err.response?.data?.message || err.message);
        }
    };

    return (
        <div className="bg-white min-h-screen pb-10 flex items-center justify-center pt-32 px-4">
            <div className="bg-white p-10 rounded-lg shadow-lg w-full max-w-md">
                {/* Toggle */}
                {!showForgot && (
                    <div className="flex justify-center mb-6">
                        <button
                            onClick={() => setIsLogin(true)}
                            className={`px-4 py-2 font-semibold rounded-t-lg ${isLogin ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-700"
                                }`}
                        >
                            Login
                        </button>
                        <button
                            onClick={() => setIsLogin(false)}
                            className={`px-4 py-2 font-semibold rounded-t-lg ${!isLogin ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-700"
                                }`}
                        >
                            Sign Up
                        </button>
                    </div>
                )}

                {/* Title */}
                <h1 className="text-3xl font-bold text-blue-950 mb-6 text-center">
                    {showForgot ? "Forgot Password" : isLogin ? "Login" : "Sign Up"}
                </h1>

                {/* Form */}
                <form className="space-y-4" onSubmit={handleSubmit}>
                    {!isLogin && !showForgot && (
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Full Name"
                            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        />
                    )}
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Email Address"
                        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                    />
                    {!showForgot && (
                        <>
                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Password"
                                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                            />
                            {!isLogin && (
                                <input
                                    type="password"
                                    name="confirmPassword"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    placeholder="Confirm Password"
                                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    required
                                />
                            )}
                        </>
                    )}
                    <button
                        type="submit"
                        className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg font-semibold transition-colors"
                    >
                        {showForgot ? "Send Reset Link" : isLogin ? "Login" : "Sign Up"}
                    </button>
                </form>

                {/* Switch / Forgot Password */}
                {!showForgot && (
                    <p className="text-center text-gray-600 mt-4">
                        <span
                            onClick={() => setShowForgot(true)}
                            className="text-blue-500 font-semibold cursor-pointer"
                        >
                            Forgot Password?
                        </span>
                    </p>
                )}
                {showForgot && (
                    <p className="text-center text-gray-600 mt-4">
                        <span
                            onClick={() => setShowForgot(false)}
                            className="text-blue-500 font-semibold cursor-pointer"
                        >
                            Back to Login
                        </span>
                    </p>
                )}
                {!showForgot && (
                    <p className="text-center text-gray-600 mt-4">
                        {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
                        <span
                            onClick={() => setIsLogin(!isLogin)}
                            className="text-blue-500 font-semibold cursor-pointer"
                        >
                            {isLogin ? "Sign Up" : "Login"}
                        </span>
                    </p>
                )}
            </div>
        </div>
    );
};

export default SignUp;

