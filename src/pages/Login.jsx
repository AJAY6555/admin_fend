// import React, { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import api from "../api/axios";
// import { useAuth } from "../context/AuthContext";

// export default function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();
//   const [msg , setMsg] = useState("")
//   const {setUser} = useAuth()
  
//   const handleSubmit = async(e) => {
//     e.preventDefault();
//     try{
//       const res = await api.post("/api/auth/login", {email, password})
      
//       const userRes = await api.get("/api/auth/login");
//       setUser(userRes.data);
    
 
      
//       setMsg(res.data.message)
//       setEmail("")
//       setPassword("")
//       setTimeout(()=>{
//         if(userRes.data.role === "admin"){
//           navigate("/admin")
//         }else{
//           navigate("/blog")
//         }
//       },1000)
//     }catch(err){
//       setMsg(err.response?.data?.message || "something went wrong")
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center px-4">
//       <div className="bg-white rounded-lg shadow-2xl p-8 w-full max-w-md">
//         <h1 className="text-3xl font-bold text-blue-600 mb-2 text-center">
//           Login
//         </h1>
//         <p className="text-gray-600 text-center mb-8">Welcome back</p>
//         {msg && <p className="text-center text-green-500 mb-4">{msg}</p>} 

//         <form onSubmit={handleSubmit}>
//           <div className="mb-6">
//             <label className="block text-gray-700 font-semibold mb-2">
//               Email
//             </label>
//             <input
//               type="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               placeholder="Enter your email"
//               className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none"
//               required
//             />
//           </div>

//           <div className="mb-6">
//             <label className="block text-gray-700 font-semibold mb-2">
//               Password
//             </label>
//             <input
//               type="password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               placeholder="Enter your password"
//               className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none"
//               required
//             />
//           </div>

//           <button
//             type="submit"
//             className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition mb-4"
//           >
//             Login
//           </button>
//         </form>

//         <p className="text-center text-gray-600">
//           Don't have an account?{" "}
//           <Link to="/signup" className="text-blue-600 font-semibold hover:underline">
//             Sign Up
//           </Link>
//         </p>
//       </div>
//     </div>
//   );
// }







import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const { setUser } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/api/auth/login", { email, password });

      // token aur user data save karein
      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
      }
      
      const userData = res.data.user || res.data;
      setUser(userData);
      localStorage.setItem("user", JSON.stringify(userData));

      setMsg("Login successful");

      setTimeout(() => {
        if (userData.role === "admin") navigate("/");
        else navigate("/blog");
      }, 1000);
    } catch (err) {
      console.error("Login Error:", err);
      setMsg(err.response?.data?.message || "Something went wrong. Check if server is running.");
    }
  };

//   const handleSubmit = async (e) => {
//   e.preventDefault();

//   try {
//     const res = await api.post("/api/auth/login", {
//       email,
//       password
//     });

//     // ✅ token save
//     localStorage.setItem("token", res.data.token);
//     console.log(res.data.token)

//     // ✅ user context save
//     setUser(res.data.user);

//     setMsg("Login successful");

//     setTimeout(() => {
//       if (res.data.user.role === "admin") navigate("/");
//       else navigate("/blog");
//     }, 1000);

//   } catch (err) {
//     setMsg(err.response?.data?.message || "Something went wrong");
//   }
// };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center px-4">
      <div className="bg-white rounded-lg shadow-2xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-blue-600 mb-2 text-center">Login</h1>
        <p className="text-gray-600 text-center mb-8">Welcome back</p>

        {msg && <p className="text-center text-green-500 mb-4">{msg}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            className="w-full p-2 border rounded"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full p-2 border rounded"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
            Login
          </button>
        </form>

        <p className="text-center mt-4 text-gray-600">
          Don't have an account?{" "}
          <Link to="/signup" className="text-blue-600 font-semibold hover:underline">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}
