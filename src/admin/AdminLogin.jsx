
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import { supabase } from "../supabaseClient";

function AdminLogin() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            const { error: loginError } =
                await supabase.auth.signInWithPassword({
                    email: email.trim(),
                    password,
                });

            if (loginError) {
                setError(loginError.message);
                return;
            }

            navigate("/admin/dashboard", { replace: true });
        } catch (err) {
            setError("Something went wrong. Please try again.");
            console.error("Login error:", err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen w-full bg-[#fff8f0] flex items-center justify-center px-4 py-8 sm:py-10">

            <div className="w-full max-w-md bg-white rounded-2xl sm:rounded-3xl shadow-xl border border-orange-100 p-5 sm:p-8 md:p-10">

                {/* HEADER */}
                <div className="text-center mb-7 sm:mb-8">

                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-orange-100 flex items-center justify-center mx-auto mb-4">
                        <Lock size={28} className="text-orange-700" />
                    </div>

                    <h1 className="text-2xl sm:text-3xl font-bold text-[#593522]">
                        Admin Login
                    </h1>

                    <p className="text-sm sm:text-base text-gray-500 mt-2">
                        Welcome back to CakeTown
                    </p>
                </div>

                {/* LOGIN FORM */}
                <form onSubmit={handleLogin} className="space-y-5">

                    {/* EMAIL */}
                    <div>
                        <label
                            htmlFor="admin-email"
                            className="block text-sm font-semibold text-[#593522] mb-2"
                        >
                            Email Address
                        </label>

                        <div className="flex items-center border border-orange-200 rounded-xl px-3 sm:px-4 focus-within:border-orange-500 focus-within:ring-2 focus-within:ring-orange-100 transition">
                            <Mail
                                size={18}
                                className="text-orange-500 shrink-0"
                            />

                            <input
                                id="admin-email"
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full min-w-0 px-3 py-3 outline-none bg-transparent text-gray-800 text-sm sm:text-base"
                                autoComplete="username"
                                required
                            />
                        </div>
                    </div>

                    {/* PASSWORD */}
                    <div>
                        <label
                            htmlFor="admin-password"
                            className="block text-sm font-semibold text-[#593522] mb-2"
                        >
                            Password
                        </label>

                        <div className="flex items-center border border-orange-200 rounded-xl px-3 sm:px-4 focus-within:border-orange-500 focus-within:ring-2 focus-within:ring-orange-100 transition">
                            <Lock
                                size={18}
                                className="text-orange-500 shrink-0"
                            />

                            <input
                                id="admin-password"
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full min-w-0 px-3 py-3 outline-none bg-transparent text-gray-800 text-sm sm:text-base"
                                autoComplete="current-password"
                                required
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword((prev) => !prev)}
                                className="text-gray-500 hover:text-orange-600 p-1 shrink-0"
                                aria-label={showPassword ? "Hide password" : "Show password"}
                            >
                                {showPassword ? (
                                    <EyeOff size={19} />
                                ) : (
                                    <Eye size={19} />
                                )}
                            </button>
                        </div>
                    </div>

                    {/* ERROR MESSAGE */}
                    {error && (
                        <p
                            role="alert"
                            className="text-red-500 text-sm wrap-break-word"
                        >
                            {error}
                        </p>
                    )}

                    {/* LOGIN BUTTON */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-[#8b4b2b] hover:bg-[#713b22] disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-3.5 rounded-xl transition text-sm sm:text-base"
                    >
                        {loading ? "Logging in..." : "Log In"}
                    </button>

                </form>

                {/* FOOTER */}
                <div className="mt-7 pt-5 border-t border-orange-100 text-center">
                    <p className="text-xs sm:text-sm text-gray-500">
                        Private access · Authorized Owner only
                    </p>

                    <p className="text-xs text-gray-400 mt-2">
                        CakeTown Admin Panel
                    </p>
                </div>

            </div>
        </div>
    );
}

export default AdminLogin;
