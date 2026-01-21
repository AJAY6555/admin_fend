// import { Navigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";

// const AdminRoute = ({ children }) => {
//   const { user, loading } = useAuth();

//   if (loading) return <p>Loading...</p>;
//   if (!user || user.role !== "admin") {
//     return <Navigate to="/not-authorized" />;
//   }

//   return children;
// };

// export default AdminRoute;









import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const AdminRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) return <p>Loading...</p>;
  if (!user || user.role !== "admin") return <Navigate to="/not-authorized" />;

  return children;
};

export default AdminRoute;
