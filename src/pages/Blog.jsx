// import React, { useEffect, useState } from "react";
// import AddBlog from "./AddBlog";
// import api from "../api/axios";
// import { useAuth } from "../context/AuthContext";

// export default function Blog() {
//   const { user, loading: authLoading } = useAuth();

//   const [blogs, setBlogs] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [editBlog, setEditBlog] = useState(null);
//   const [showForm, setShowForm] = useState(false);
//   const [msg, setMsg] = useState("");

//   const isLoggedIn = !!user;
//   const isAdmin = user?.role === "admin";

//   const getData = async () => {
//     try {
//       setLoading(true);
//       const res = await api.get("/api/blog/blogs");
//       setBlogs(res.data);
//     } catch (err) {
//       console.log(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     if (user) {
//       getData();
//     }
//   }, [user]);

//   const handleDelete = async (id) => {
//     if (!isAdmin) return;

//     if (!window.confirm("Are you sure you want to delete this blog?")) return;

//     try {
//       await api.delete(`/api/admin/blogs/${id}`);
//       setMsg("Blog deleted successfully");
//       getData();
//       setTimeout(() => setMsg(""), 3000);
//     } catch (err) {
//       setMsg("Failed to delete blog");
//       setTimeout(() => setMsg(""), 3000);
//     }
//   };

//   const handleEdit = (blog) => {
//     if (!isAdmin) return;
//     setEditBlog(blog);
//     setShowForm(true); 
//   };

//   if (authLoading || loading) {
//     return <div className="p-6 text-lg">Loading...</div>;
//   }

//   if (!isLoggedIn) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-100">
//         <div className="bg-white p-8 rounded shadow text-center">
//           <h2 className="text-2xl font-bold text-red-600 mb-4">
//             Please Login
//           </h2>
//           <a
//             href="/login"
//             className="bg-blue-600 text-white px-6 py-2 rounded"
//           >
//             Go to Login
//           </a>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-100 px-4 py-8">
//       {msg && (
//         <div className="max-w-7xl mx-auto mb-4 p-3 bg-green-100 text-green-700 rounded">
//           {msg}
//         </div>
//       )}

  

//       {isAdmin && showForm && (
//         <AddBlog
//           refreshBlogs={getData}
//           editBlog={editBlog}
//           setEditBlog={setEditBlog}
//         />
//       )}

//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto mt-8">
//         {blogs.map((item) => (
//           <div
//             key={item._id}
//             className="bg-white rounded-xl shadow p-5 flex flex-col justify-between"
//           >
//             <div>
//               <h2 className="text-lg font-semibold">
//                 Title: {item.title}
//               </h2>
//               <p className="text-sm mt-2">Content: {item.content}</p>
//               <p className="text-sm mt-1">Author: {item.author}</p>
//               <p className="text-sm mt-1">Min: {item.min}</p>
//             </div>

//             {isAdmin && (
//               <div className="flex gap-3 mt-4">
//                 <button
//                   onClick={() => handleDelete(item._id)}
//                   className="bg-red-500 text-white px-4 py-2 rounded"
//                 >
//                   Delete
//                 </button>

//                 <button
//                   onClick={() => handleEdit(item)}
//                   className="bg-green-500 text-white px-4 py-2 rounded"
//                 >
//                   Edit
//                 </button>
//               </div>
//             )}
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }









import React, { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Blog() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");

  const isLoggedIn = !!user;
  const isAdmin = user?.role === "admin";

  const getData = async () => {
    try {
      setLoading(true);
      const res = await api.get("/api/blog/blogs");
      setBlogs(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      getData();
    }
  }, [user]);

  const handleDelete = async (id) => {
    if (!isAdmin) return;

    if (!window.confirm("Are you sure you want to delete this blog?")) return;

    try {
      await api.delete(`/api/admin/blogs/${id}`);
      setMsg("Blog deleted successfully");
      getData();
      setTimeout(() => setMsg(""), 3000);
    } catch (err) {
      setMsg("Failed to delete blog");
      setTimeout(() => setMsg(""), 3000);
    }
  };

  // ✅ EDIT → AddBlog page
  const handleEdit = (blog) => {
    if (!isAdmin) return;
    navigate("/addblog", {
      state: { blog },
    });
  };

  if (authLoading || loading) {
    return <div className="p-6 text-lg">Loading...</div>;
  }

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white p-8 rounded shadow text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-4">
            Please Login
          </h2>
          <a
            href="/login"
            className="bg-blue-600 text-white px-6 py-2 rounded"
          >
            Go to Login
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-8">
      {msg && (
        <div className="max-w-7xl mx-auto mb-4 p-3 bg-green-100 text-green-700 rounded">
          {msg}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        {blogs.map((item) => (
          <div
            key={item._id}
            className="bg-white rounded-xl shadow p-5 flex flex-col justify-between"
          >
            <div>
              <h2 className="text-lg font-semibold">
                Title: {item.title}
              </h2>
              <p className="text-sm mt-2">Content: {item.content}</p>
              <p className="text-sm mt-1">Author: {item.author}</p>
              <p className="text-sm mt-1">Min: {item.min}</p>
            </div>

            {isAdmin && (
              <div className="flex gap-3 mt-4">
                <button
                  onClick={() => handleDelete(item._id)}
                  className="bg-red-500 text-white px-4 py-2 rounded"
                >
                  Delete
                </button>

                <button
                  onClick={() => handleEdit(item)}
                  className="bg-green-500 text-white px-4 py-2 rounded"
                >
                  Edit
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

