import React from "react";

export default function NotAuthorized() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <h2 className="text-2xl font-bold text-red-600">
        You are not authorized to view this page
      </h2>
    </div>
  );
}
