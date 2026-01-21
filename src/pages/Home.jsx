import React from "react";
import { Link } from "react-router-dom";


function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-100 flex items-center justify-center px-6">
      <div className="max-w-6xl w-full bg-white rounded-3xl shadow-2xl p-12">
        
       
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold text-blue-600 mb-4">
            Welcome 👋
          </h1>
          <p className="text-xl text-gray-600">
            Personal Blog & Portfolio
          </p>
        </div>

       
        <div className="my-10 flex justify-center">
          <div className="h-1 w-28 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"></div>
        </div>

       
        <div className="text-center max-w-3xl mx-auto text-gray-700 text-lg leading-relaxed space-y-4">
          <p>
            Hi, I'm{" "}
            <span className="font-semibold text-gray-900">
              Ajay Singh Tanwar
            </span>
            , a passionate learner and aspiring web developer.
          </p>

          <p>
            I love building clean, responsive, and user-friendly web
            applications using modern technologies like{" "}
            <span className="font-medium text-indigo-600">
              React, JavaScript, and Tailwind CSS
            </span>.
          </p>
        </div>

        
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-blue-50 p-6 rounded-2xl text-center shadow-sm">
            <h3 className="text-xl font-semibold text-blue-600 mb-2">
              🚀 Learning
            </h3>
            <p className="text-gray-600">
              Continuously improving my skills in web development.
            </p>
          </div>

          <div className="bg-indigo-50 p-6 rounded-2xl text-center shadow-sm">
            <h3 className="text-xl font-semibold text-indigo-600 mb-2">
              💡 Projects
            </h3>
            <p className="text-gray-600">
              Creating real-world projects to gain practical experience.
            </p>
          </div>

          <div className="bg-purple-50 p-6 rounded-2xl text-center shadow-sm">
            <h3 className="text-xl font-semibold text-purple-600 mb-2">
              📖 Blogging
            </h3>
            <p className="text-gray-600">
              Sharing my thoughts, learnings, and journey.
            </p>
          </div>
        </div>

        
        <div className="mt-12 flex justify-center gap-5">
          <Link to="/blog" className="px-7 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition">
            View Blogs
          </Link>
          <Link to="/about" className="px-7 py-3 border border-blue-600 text-blue-600 rounded-xl font-medium hover:bg-blue-50 transition">
            About Me
          </Link>
        </div>

      </div>
    </div>
  );
}

export default Home;

