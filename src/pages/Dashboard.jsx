import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function Dashboard() {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);

    useEffect(() => {
        const token = localStorage.getItem("token");
        const userData = localStorage.getItem("user");

        // ✅ Token இல்லன்னா login page-க்கு redirect
        if (!token) {
            navigate("/");
            return;
        }

        if (userData) setUser(JSON.parse(userData));
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/");
    };

    return (
        <div className="min-h-screen bg-black text-white">
            {/* Navbar */}
            <nav className="flex justify-between items-center px-10 py-4 bg-black">
                <h1 className="text-red-600 text-3xl font-bold">NETFLIX</h1>
                <div className="flex items-center gap-4">
                    <span className="text-gray-300 text-lg">{user?.email}</span>
                    <button
                        onClick={handleLogout}
                        className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded text-sm font-semibold transition"
                    >
                        Sign Out
                    </button>
                </div>
            </nav>

            {/* Hero */}
            <div className="min-h-screen flex items-center  justify-center px-4">

                <div className="bg-white  text-black rounded-xl 
    p-6 sm:p-8 md:p-10 
    w-full max-w-sm sm:max-w-md text-center shadow-lg">

                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
                        Welcome back! 👋
                    </h2>
                    <div className="flex gap-2 items-center justify-center">

                        <p className="text-gray-400 font-semibold text-base sm:text-lg break-words">
                            Logged in as
                        </p>

                        <p className="text-black font-semibold text-base sm:text-lg break-words">
                            {user?.email}
                        </p>
                    </div>
                </div>

            </div>
        </div>
    );
}

export default Dashboard;