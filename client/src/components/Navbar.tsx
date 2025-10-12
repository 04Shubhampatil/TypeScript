import * as React from "react";
import { Link } from "react-router-dom";
import SearchBar from "./SearchBar";
import { useDispatch } from "react-redux";
import { setUser } from "../Redux/authSlice";
import { useAppSelector } from "../hook/lod";

function Navbar() {
  const dispatch = useDispatch();
  const loading = useAppSelector((state) => state.auth.loading);
  const user = useAppSelector((state) => state.auth.user);

  const handleLogout = () => {
    dispatch(setUser(null));
  };

  return (
    <header className="w-full bg-white border-b shadow-sm">
      <nav className="flex justify-between items-center px-8 py-3">
        {/* Left: Logo */}
        <div className="text-2xl font-bold">
          <Link
            to="/"
            className="hover:text-[#d44826] transition-colors duration-200"
          >
            <span className="text-[#d44826]">Boo</span>kies
          </Link>
        </div>

        {/* Center: Search Bar */}
        <div className="hidden md:block w-[350px]">
          <SearchBar />
        </div>

        {/* Right: Menu */}
        <ul className="flex items-center space-x-6 text-gray-700 font-medium">
          {user?.role === "admin" ? (
            <>
              <li>
                <Link
                  to="/admin-home"
                  className="hover:text-[#d44826] transition-colors duration-200"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/add-book"
                  className="hover:text-[#d44826] transition-colors duration-200"
                >
                  Add Book
                </Link>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link
                  to="/"
                  className="hover:text-[#d44826] transition-colors duration-200"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="hover:text-[#d44826] transition-colors duration-200"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-[#d44826] transition-colors duration-200"
                >
                  Contact
                </Link>
              </li>
            </>
          )}

          {user ? (
            <div className="flex items-center space-x-3">
              <Link
                to="/profile"
                className="flex items-center space-x-2 bg-[#d44826] text-white px-4 py-2 rounded-lg hover:bg-[#b33d21] transition-colors duration-200 shadow-sm"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>{user.userName || "Profile"}</span>
              </Link>

              <button
                onClick={handleLogout}
                disabled={loading}
                className="px-4 py-2 border border-[#d44826] text-[#d44826] rounded-lg hover:bg-[#d44826] hover:text-white transition-colors duration-200"
              >
                {loading ? "Logging out..." : "Logout"}
              </button>
            </div>
          ) : (
            <>
              <li>
                <Link
                  to="/login"
                  className="hover:text-[#d44826] transition-colors duration-200"
                >
                  Login
                </Link>
              </li>
              <li>
                <Link
                  to="/signup"
                  className="hover:text-[#d44826] transition-colors duration-200"
                >
                  Sign Up
                </Link>
              </li>
            </>
          )}
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
