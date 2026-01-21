import React from "react";

function About() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
      <div className="max-w-4xl bg-white rounded-2xl shadow-lg p-10">
        
        {/* Header */}
        <h1 className="text-4xl font-bold text-blue-600 mb-2">
          About Me
        </h1>
        <p className="text-gray-500 mb-6">
          Learn more about who I am and what I do
        </p>

        {/* Content */}
        <div className="space-y-5 text-gray-700 text-lg leading-relaxed">
          <p>
            Hi 👋, my name is{" "}
            <span className="font-semibold text-gray-900">
              Ajay Singh Tanwar
            </span>.
            I am a passionate web developer who loves building clean,
            responsive, and user-friendly web applications.
          </p>

          <p>
            I work with modern technologies like{" "}
            <span className="font-medium text-blue-600">
              React, JavaScript, Node.js, and Tailwind CSS
            </span>{" "}
            to create fast and scalable projects.
          </p>

          <p>
            My goal is to continuously learn new skills and turn ideas
            into real-world digital products that solve problems and
            provide great user experiences.
          </p>
        </div>

        {/* Footer / Highlight */}
        <div className="mt-8 flex flex-wrap gap-4">
          <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
            Frontend Developer
          </span>
          <span className="px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium">
            React Developer
          </span>
          <span className="px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
            Lifelong Learner
          </span>
        </div>
      </div>
    </div>
  );
}

export default About;

