import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [loading, setLoading] = useState(true);

  const fetchUser = async () => {
    try {
      // Agar backend par profile endpoint hai toh use karein, 
      // warna sirf loading false kardein kyunki humne state initialize kardi hai.
      const res = await api.get("/api/auth/profile").catch(() => null); 
      if (res && res.data) {
        setUser(res.data);
        localStorage.setItem("user", JSON.stringify(res.data));
      }
    } catch (err) {
      console.error("Fetch User Error:", err);
    } finally {
      setLoading(false);
    }
  };

  // const logout = async () => {
  //   try {
  //     await api.get("/api/auth/logout");
  //     setUser(null);
  //   } catch (err) {
  //     console.error("Logout Error:", err);
  //   }
  // };


   const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  useEffect(() => {
    fetchUser();
  }, []);

  return (
    <AuthContext.Provider value={{ user, setUser, loading, fetchUser, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
