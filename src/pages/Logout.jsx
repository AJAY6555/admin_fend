import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Logout() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    logout();          // 🔥 token + user clear
    navigate("/login"); // 🔥 redirect to login
  }, [logout, navigate]);



  return (
    <div className="min-h-screen flex items-center justify-center">
      <h2 className="text-xl font-semibold text-gray-700">
        Logging out...
      </h2>
    </div>
  );
}

export default Logout;

