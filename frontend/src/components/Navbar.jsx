import { Link, useNavigate } from "react-router-dom";
import { LogOut, Home, UserPlus, LogIn, Video } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";
import { signOut } from "aws-amplify/auth";
import { UserRound } from "lucide-react";


export default function Navbar() {
  const navigate = useNavigate();
  const { isLoggedIn, logout } = useAuth();
  const [toast, setToast] = useState(null);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleLogout = async () => {
    try {
      await logout();
      showToast("Logout successful!", "success");
      navigate("/login");
    } catch (err) {
      showToast("Error logging out.", "error");
    }
  };

  return (
    <>
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/80 border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 ">
            {/* LEFT LINKS */}
            <div className="flex  items-center gap-1  w-[70%] mx-auto justify-between">
              <Link
                to="/"
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-100 hover:text-gray-900 transition-all font-medium"
              >
                <Home size={18} />
                <span>Home</span>
              </Link>

              {!isLoggedIn && (
                <>
                  <Link
                    to="/signup"
                    className="flex items-center gap-2 px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-100 hover:text-gray-900 transition-all font-medium"
                  >
                    <UserPlus size={18} />
                    <span>Sign Up</span>
                  </Link>

                  <Link
                    to="/login"
                    className="flex items-center gap-2 px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-100 hover:text-gray-900 transition-all font-medium"
                  >
                    <LogIn size={18} />
                    <span>Login</span>
                  </Link>
                </>
              )}

              {/* Video link only when logged in */}
              {isLoggedIn && (
                <Link
                  to="/video"
                  className="flex items-center gap-2 px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-100 hover:text-gray-900 transition-all font-medium"
                >
                  <Video size={18} />
                  <span>Video</span>
                </Link>
              )}

              <Link
                to="/about"
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-gray-700 
             hover:bg-gray-100 hover:text-gray-900 transition-all duration-200 font-medium"
              >
                <UserRound size={18}></UserRound>
                <span>About</span>
              </Link>
            </div>

            {/* LOGOUT BUTTON */}
            {isLoggedIn && (
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-red-500 to-red-600 text-white hover:from-red-600 hover:to-red-700 transition-all shadow-md font-medium"
              >
                <LogOut size={18} />
                <span>Logout</span>
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Toast */}
      {toast && (
        <div className="fixed top-20 right-4 z-50 animate-slide-in">
          <div
            className={`px-4 py-3 rounded-lg shadow-lg min-w-[300px] flex items-center gap-3 ${
              toast.type === "success"
                ? "bg-green-500 text-white"
                : "bg-red-500 text-white"
            }`}
          >
            <span className="flex-1">{toast.message}</span>
            <button onClick={() => setToast(null)}>✖</button>
          </div>
        </div>
      )}
    </>
  );
}
