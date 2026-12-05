
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    // Temporary frontend navigation.
    // Secure authentication will be added with Supabase.
    navigate("/admin/dashboard");
  };

  return (
    <div className="min-h-screen bg-[#fff8f0] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-orange-100 p-8 sm:p-10">

        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-orange-100 flex items-center justify-center mx-auto mb-4">
            <Lock size={30} className="text-orange-700" />
          </div>

          <h1 className="text-3xl font-bold text-[#593522]">
            Admin Login
          </h1>

          <p className="text-gray-500 mt-2">
            Welcome back to CakeTown
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">

          <div>
            <label className="block text-sm font-semibold text-[#593522] mb-2">
              Email Address
            </label>

            <div className="flex items-center border border-orange-200 rounded-xl px-4 focus-within:border-orange-500">
              <Mail size={18} className="text-orange-500" />

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-3 outline-none bg-transparent text-gray-800"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#593522] mb-2">
              Password
            </label>

            <div className="flex items-center border border-orange-200 rounded-xl px-4 focus-within:border-orange-500">
              <Lock size={18} className="text-orange-500" />

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-3 outline-none bg-transparent text-gray-800"
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-gray-500 hover:text-orange-600"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>
          </div>

          {error && (
            <p className="text-red-500 text-sm">{error}</p>
          )}

          <button
            type="submit"
            className="w-full bg-[#8b4b2b] hover:bg-[#713b22] text-white font-semibold py-3.5 rounded-xl transition"
          >
            Log In
          </button>

        </form>

        <div className="mt-7 pt-5 border-t border-orange-100 text-center">
          <p className="text-sm text-gray-500">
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
