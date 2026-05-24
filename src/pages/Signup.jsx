import { useState } from "react";
import { useNavigate } from "react-router-dom";
import bgImage from "../assets/netflix-bg.jpg";

function Signup() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [msg, setMsg] = useState("");
    const [loading, setLoading] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);


    const navigate = useNavigate();

    const handleSignup = async () => {
        setMsg("");
        setLoading(true);

        const cleanEmail = email.trim().toLowerCase();
        const cleanPassword = password.trim();

        if (!cleanEmail || !cleanPassword) {
            setMsg("All fields required.");
            setLoading(false);
            return;
        }

        try {
            const res = await fetch("http://localhost:5000/signup", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: cleanEmail, password: cleanPassword }),
            });

            const data = await res.json();

            if (!res.ok) {
                setMsg(data.message || "Signup failed.");
                setLoading(false);
                return;
            }

            // Auto login
            const loginRes = await fetch("http://localhost:5000/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: cleanEmail, password: cleanPassword }),
            });

            const loginData = await loginRes.json();

            if (loginData.success) {
                localStorage.setItem("token", loginData.token);
                localStorage.setItem("user", JSON.stringify(loginData.user));
                setMsg("Account created! Redirecting... ✅");
                setTimeout(() => navigate("/dashboard"), 800);
            } else {
                setMsg("Signup done but login failed.");
            }
        } catch {
            setMsg("Server error.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div
            className="min-h-screen relative flex items-center justify-center px-4"
            style={{
                backgroundImage: `url(${bgImage})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
        >

            {/* Overlay */}
            <div className="absolute inset-0 bg-black opacity-60" />

            {/* Logo */}
            <div className="absolute top-4 left-4 sm:top-6 sm:left-10 z-20">
                <h1 className="text-red-600 text-2xl sm:text-4xl font-bold 
animate-[slideInLeft_0.6s_ease-out]">
                    NETFLIX
                </h1>
            </div>
            {/* Icon */}
            <i
                className={`fa-solid ${menuOpen ? "fa-xmark rotate-90" : "fa-bars"} 
  text-white text-xl absolute top-4 right-4 md:hidden z-30 
  cursor-pointer transition duration-300`}
                onClick={() => setMenuOpen(!menuOpen)}
            ></i>

            {/* Menu */}
            <div
                className={`absolute top-14 right-4 w-44 
  bg-black bg-opacity-95 rounded-lg p-4 z-30 shadow-lg
  transform transition-all duration-300 ease-out
  ${menuOpen ? "opacity-100 translate-y-0 scale-100" : "opacity-0 -translate-y-4 scale-95 pointer-events-none"}`}
            >

                <p className="text-white py-2 px-2 rounded-md cursor-pointer 
  hover:bg-gray-800 hover:text-red-500 transition">
                    Home
                </p>

                <p className="text-white py-2 px-2 rounded-md cursor-pointer 
  hover:bg-gray-800 hover:text-red-500 transition">
                    About
                </p>

            </div>

            {/* Signup Card */}
            <div className="relative z-10 bg-black/80 rounded-md 
p-6 sm:p-10 md:p-12 
w-full max-w-sm sm:max-w-md
transform transition-all duration-700 ease-out
animate-[fadeIn_0.7s_ease-out]">

                <h2 className="text-white text-2xl sm:text-3xl font-bold mb-6">
                    Sign Up
                </h2>

                <input
                    type="email"
                    placeholder="Email or username"
                    className="w-full p-3 sm:p-4 mb-4 rounded bg-gray-700 text-white 
placeholder-gray-400 focus:outline-none 
focus:ring-2 focus:ring-gray-500 focus:scale-[1.02]
transition duration-200"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    className="w-full p-3 sm:p-4 mb-4 rounded bg-gray-700 text-white 
placeholder-gray-400 focus:outline-none 
focus:ring-2 focus:ring-gray-500 focus:scale-[1.02]
transition duration-200"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                {msg && (
                    <p className="text-yellow-400 text-xs sm:text-sm mb-4 
      bg-orange-900 bg-opacity-40 p-2 rounded">
                        ⚠️ {msg}
                    </p>
                )}

                <button
                    onClick={handleSignup}
                    disabled={loading}
                    className="w-full bg-red-600 hover:bg-red-700 text-white 
py-3 sm:py-4 rounded font-semibold text-base sm:text-lg 
transition transform active:scale-95 hover:scale-[1.02]"
                >
                    {loading ? "Please wait..." : "Sign Up"}
                </button>

                <p className="text-gray-500 mt-5 sm:mt-6 text-xs sm:text-sm">
                    Already have an account?{" "}
                    <span
                        className="text-white font-semibold hover:underline cursor-pointer"
                        onClick={() => navigate("/")}
                    >
                        Sign in.
                    </span>
                </p>

            </div>
        </div>
    );
}

export default Signup;