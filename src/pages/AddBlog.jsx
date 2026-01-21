// import React, { useEffect, useState } from "react";
// import api from "../api/axios";

// function AddBlog({ refreshBlogs, editBlog, setEditBlog }) {
//   const [title, setTitle] = useState("");
//   const [content, setContent] = useState("");
//   const [author, setAuthor] = useState("");
//   const [min, setMin] = useState("");
//   const [msg, setMsg] = useState("");

//   useEffect(() => {
//     if (editBlog) {
//       setTitle(editBlog.title);
//       setContent(editBlog.content);
//       setAuthor(editBlog.author);
//       setMin(editBlog.min);
//     }
//   }, [editBlog]);

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       if (editBlog) {
//         await api.put(`/api/admin/addblog/${editBlog._id}`, {
//           title,
//           content,
//           author,
//           min: Number(min),
//         });
//         setEditBlog(null);
//         setMsg("Blog updated successfully");
//       } else {
//         await api.post("/api/admin/addblog", {
//           title,
//           content,
//           author,
//           min: Number(min),
//         });
//         setMsg("Blog added successfully");
//       }

//       setTitle("");
//       setContent("");
//       setAuthor("");
//       setMin("");
//       if (refreshBlogs) refreshBlogs();
//       setTimeout(() => setMsg(""), 3000);
//     } catch (err) {
//       setMsg("Something went wrong");
//     }
//   };

//   return (
//     <div className="w-7/12 mx-auto mt-10 bg-white shadow-lg rounded-xl p-8">
//       {msg && <p className="text-center text-green-600 mb-4">{msg}</p>}

//       <form onSubmit={handleSubmit} className="space-y-4">
//         <input
//           type="text"
//           placeholder="Title"
//           className="w-full p-2 border rounded"
//           value={title}
//           onChange={(e) => setTitle(e.target.value)}
//         />

//         <textarea
//           placeholder="Content"
//           className="w-full p-2 border rounded"
//           value={content}
//           onChange={(e) => setContent(e.target.value)}
//         />

//         <input
//           type="text"
//           placeholder="Author"
//           className="w-full p-2 border rounded"
//           value={author}
//           onChange={(e) => setAuthor(e.target.value)}
//         />

//         <input
//           type="number"
//           placeholder="Min"
//           className="w-full p-2 border rounded"
//           value={min}
//           onChange={(e) => setMin(e.target.value)}
//         />

//         <button className="bg-blue-600 text-white px-6 py-2 rounded">
//           {editBlog ? "Update Blog" : "Add Blog"}
//         </button>
//       </form>
//     </div>
//   );
// }

// export default AddBlog;






import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../api/axios";

function AddBlog() {
  const location = useLocation();
  const navigate = useNavigate();

  // 👇 Edit data route se aa raha hoga
  const editBlog = location.state?.blog || null;

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [author, setAuthor] = useState("");
  const [min, setMin] = useState("");
  const [msg, setMsg] = useState("");

  // 🔥 Edit click par form auto-fill
  useEffect(() => {
    if (editBlog) {
      setTitle(editBlog.title);
      setContent(editBlog.content);
      setAuthor(editBlog.author);
      setMin(editBlog.min);
    }
  }, [editBlog]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editBlog) {
        // ✅ UPDATE
        await api.put(`/api/admin/blogs/${editBlog._id}`, {
          title,
          content,
          author,
          min: Number(min),
        });
        setMsg("Blog updated successfully");
      } else {
        // ✅ ADD
        await api.post("/api/admin/addblog", {
          title,
          content,
          author,
          min: Number(min),
        });
        setMsg("Blog added successfully");
      }

      setTimeout(() => {
        navigate("/blog"); // 🔁 Back to blog page
      }, 1500);

    } catch (err) {
      setMsg("Something went wrong");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-start">
      <div className="w-7/12 mt-10 bg-white shadow-lg rounded-xl p-8">

        {msg && (
          <p className="text-center text-green-600 mb-4 font-medium">
            {msg}
          </p>
        )}

        <h2 className="text-2xl font-bold mb-6 text-center">
          {editBlog ? "Edit Blog" : "Add Blog"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Title"
            className="w-full p-2 border rounded"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <textarea
            placeholder="Content"
            className="w-full p-2 border rounded"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Author"
            className="w-full p-2 border rounded"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            required
          />

          <input
            type="number"
            placeholder="Min"
            className="w-full p-2 border rounded"
            value={min}
            onChange={(e) => setMin(e.target.value)}
            required
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          >
            {editBlog ? "Update Blog" : "Add Blog"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddBlog;

