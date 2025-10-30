import React from "react";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";

const Dashboard = ({ user }) => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await auth.signOut();
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-6 text-gray-900">
      <div className="bg-white shadow-lg rounded-lg p-8 max-w-2xl w-full text-center">
        <h1 className="text-3xl font-semibold mb-4">
          Welcome, <span className="font-semibold">{String(user.displayName).charAt(0).toUpperCase() + String(user.displayName).slice(1)}</span>!
        </h1>
        <div className="mb-6 text-gray-600 flex flex-col justify-center items-center">
          <div>Your UID: <span className="font-mono">{user.uid}</span></div>
          <div>Your Email: <span className="font-mono">{user.email}</span></div>
        </div>

        <button
          onClick={handleLogout}
          className="cursor-pointer bg-gray-800 text-white px-6 py-2 rounded-md hover:bg-gray-900 transition focus:outline-none focus:ring-2 focus:ring-gray-700"
          aria-label="Logout button"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
