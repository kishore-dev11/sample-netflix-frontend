import { useState } from "react";
import { useNavigate } from "react-router-dom";
import bgImage from "../assets/netflix-bg.jpg";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    const navigate = useNavigate();

    const handleLogin = async () => {
        setError("");

        if (!email || !password) {
            setError("Please enter your email and password.");
            return;
        }

        setLoading(true);
        try {
            const res = await fetch("http://localhost:5000/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    email: email.trim().toLowerCase(),
                    password: password.trim(),
                }),
            });

            const data = await res.json();

            if (data.success) {
                localStorage.setItem("token", data.token);
                localStorage.setItem("user", JSON.stringify(data.user));
                navigate("/dashboard");
            } else {
                setError("Invalid email or password.");
            }
        } catch {
            setError("Server error. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    // ✅ Enter key support
    const handleKeyDown = (e) => {
        if (e.key === "Enter") handleLogin();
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
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black opacity-60" />

            {/* Netflix Logo */}
            <div className="absolute top-4 left-4 sm:top-6 sm:left-10">
                <h1 className="text-red-600 text-2xl sm:text-4xl font-bold 
animate-[slideInLeft_0.6s_ease-out]">
                    NETFLIX
                </h1>
            </div>

            {/* Login Box */}
            <div className="relative z-10 bg-black bg-opacity-80 rounded-md 
p-6 sm:p-10 md:p-12 
w-full max-w-sm sm:max-w-md
transform transition-all duration-700 ease-out
animate-[fadeIn_0.7s_ease-out]">

                <h2 className="text-white text-2xl sm:text-3xl font-bold mb-6">
                    Sign In
                </h2>

                <input
                    type="email"
                    placeholder="Email or phone number"
                    className="w-full p-3 sm:p-4 mb-4 rounded bg-gray-700 text-white 
placeholder-gray-400 focus:outline-none 
focus:ring-2 focus:ring-gray-500 focus:scale-[1.02]
transition duration-200"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onKeyDown={handleKeyDown}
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
                    onKeyDown={handleKeyDown}
                />

                {error && (
                    <p className="text-yellow-400 text-xs sm:text-sm mb-4 bg-orange-900 bg-opacity-40 p-2 rounded">
                        ⚠️ {error}
                    </p>
                )}

                <button
                    onClick={handleLogin}
                    disabled={loading}
                    className="w-full bg-red-600 hover:bg-red-700 text-white 
py-3 sm:py-4 rounded font-semibold text-base sm:text-lg 
transition transform active:scale-95 hover:scale-[1.02]"
                >
                    {loading ? "Signing in..." : "Sign In"}
                </button>

                <div className="flex justify-between items-center mt-4 text-xs sm:text-sm">
                    <label className="flex items-center text-gray-400 gap-2 cursor-pointer">
                        <input type="checkbox" className="accent-gray-400" />
                        Remember me
                    </label>
                    <span className="text-gray-400 hover:underline cursor-pointer">
                        Need help?
                    </span>
                </div>

                <div className=" p-1 mt-1 rounded-full flex items-center justify-center gap-3 hover:scale-110 transition duration-300 cursor-pointer">
                    <svg
                        className="w-5 h-5 sm:w-6 sm:h-6"
                        viewBox="-3 0 262 262"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path d="M255.878 133.451c0-10.734-.871-18.567-2.756-26.69H130.55v48.448h71.947c-1.45 12.04-9.283 30.172-26.69 42.356l-.244 1.622 38.755 30.023 2.685.268c24.659-22.774 38.875-56.282 38.875-96.027" fill="#4285F4" />
                        <path d="M130.55 261.1c35.248 0 64.839-11.605 86.453-31.622l-41.196-31.913c-11.024 7.688-25.82 13.055-45.257 13.055-34.523 0-63.824-22.773-74.269-54.25l-1.531.13-40.298 31.187-.527 1.465C35.393 231.798 79.49 261.1 130.55 261.1" fill="#34A853" />
                        <path d="M56.281 156.37c-2.756-8.123-4.351-16.827-4.351-25.82 0-8.994 1.595-17.697 4.206-25.82l-.073-1.73L15.26 71.312l-1.335.635C5.077 89.644 0 109.517 0 130.55s5.077 40.905 13.925 58.602l42.356-32.782" fill="#FBBC05" />
                        <path d="M130.55 50.479c24.514 0 41.05 10.589 50.479 19.438l36.844-35.974C195.245 12.91 165.798 0 130.55 0 79.49 0 35.393 29.301 13.925 71.947l42.211 32.783c10.59-31.477 39.891-54.251 74.414-54.251" fill="#EB4335" />
                    </svg>

                    <svg
                        className="w-5 h-5 sm:w-6 sm:h-6"
                        viewBox="126.445 2.281 589 589"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <circle cx="420.945" cy="296.781" r="294.5" fill="#3c5a9a" />
                        <path
                            d="M516.704 92.677h-65.239c-38.715 0-81.777 16.283-81.777 72.402.189 19.554 0 38.281 0 59.357H324.9v71.271h46.174v205.177h84.847V294.353h56.002l5.067-70.117h-62.531s.14-31.191 0-40.249c0-22.177 23.076-20.907 24.464-20.907 10.981 0 32.332.032 37.813 0V92.677z"
                            fill="#ffffff"
                        />
                    </svg>
                </div>

                <p className="text-gray-500 mt-6 sm:mt-8 text-xs sm:text-sm">
                    New to Netflix?{" "}
                    <span
                        className="text-white font-semibold hover:underline cursor-pointer"
                        onClick={() => navigate("/signup")}
                    >
                        Sign up now.
                    </span>
                </p>
            </div>
        </div>
    );
}

export default Login;