import { useState } from "react";
import { useNavigate } from "react-router-dom";
import adminApi from "../api/adminApi";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await adminApi.post("/admin/login", {
        email,
        password
      });

      localStorage.setItem("adminToken", res.data.token);
      navigate("/admin");
    } catch (err) {
      setError("Invalid admin credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-screen h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">

        {/* HEADER */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-extrabold text-gray-800">
            MyGymSpace Admin
          </h1>
          <p className="text-sm text-gray-500 mt-2">
            Login to manage gyms
          </p>
        </div>

        {/* FORM */}
        <form onSubmit={handleLogin} className="space-y-5">

          {/* EMAIL */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@mygymspace.in"
              required
              className="
                w-full
                px-4 py-3
                bg-white
                border-2 border-gray-400
                rounded-lg
                text-gray-900
                caret-black
                placeholder-gray-400
                focus:outline-none
                focus:border-black
                focus:ring-1 focus:ring-black
              "
            />
          </div>

          {/* PASSWORD */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="
                w-full
                px-4 py-3
                bg-white
                border-2 border-gray-400
                rounded-lg
                text-gray-900
                caret-black
                placeholder-gray-400
                focus:outline-none
                focus:border-black
                focus:ring-1 focus:ring-black
              "
            />
          </div>

          {error && (
            <p className="text-sm text-red-600 text-center">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="
              w-full
              py-3
              bg-black
              text-white
              rounded-lg
              font-semibold
              hover:bg-gray-900
              disabled:opacity-60
            "
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="text-xs text-gray-400 text-center mt-8">
          © {new Date().getFullYear()} MyGymSpace
        </p>
      </div>
    </div>
  );
}
