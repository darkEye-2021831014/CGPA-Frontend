import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom"; // ✅ Import useNavigate

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate(); // ✅ Initialize navigate

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await login(email, password); // your login API call
      console.log("Logged in user:", user);

      // ✅ Navigate programmatically after successful login
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      alert("Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Glow Background */}
      <div className="absolute w-[400px] h-[400px] bg-blue-600 opacity-30 rounded-full blur-3xl top-[-100px] left-[-100px]" />
      <div className="absolute w-[400px] h-[400px] bg-indigo-600 opacity-30 rounded-full blur-3xl bottom-[-100px] right-[-100px]" />

      <div className="backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl rounded-3xl p-10 w-full max-w-md z-10">
        <h1 className="text-4xl font-semibold text-white text-center mb-8">
          Result System
        </h1>

        <form onSubmit={handleLogin} className="space-y-6">
          <input
            type="email"
            placeholder="Gmail"
            className="w-full px-4 py-3 bg-white/20 rounded-xl text-white placeholder-white/60 focus:ring-2 focus:ring-blue-400 outline-none"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full px-4 py-3 bg-white/20 rounded-xl text-white placeholder-white/60 focus:ring-2 focus:ring-blue-400 outline-none"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            className={`w-full py-3 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold hover:scale-[1.02] transition ${loading ? "cursor-not-allowed opacity-70" : ""}`}
            disabled={loading} // ✅ Disable button when loading
          >
            {loading ? "Signing In..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}
