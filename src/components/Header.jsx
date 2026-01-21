import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="bg-white shadow-md">
      <nav className="flex items-center justify-between px-8 py-4 max-w-7xl mx-auto">
        <Link to="/" className="text-2xl font-bold text-blue-600">
          AJAY
        </Link>

        <div className="hidden md:flex gap-8 text-gray-700">
          <Link to="/" className="hover:text-blue-600 transition duration-200 font-medium">Home</Link>
          <Link to="/about" className="hover:text-blue-600 transition duration-200 font-medium">About</Link>
        
         <Link
  to={user ? "/blog" : "/login"}
  className="hover:text-blue-600 transition duration-200 font-medium"
>
  Blog
</Link>

          {user?.role === "admin" && (
            <Link to="/addblog" className="hover:text-blue-600 transition duration-200 font-medium">AddBlog</Link>
          )}
        </div>

        <div>
          {!user ? (
            <Link to="/login" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition duration-200 font-medium">
              Login
            </Link>
          ) : (
            <button 
              onClick={handleLogout}
              className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition duration-200 font-medium"
            >
              Logout
            </button>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Header;
