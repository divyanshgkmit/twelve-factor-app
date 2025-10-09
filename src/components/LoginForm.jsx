import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../firebase";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { MdErrorOutline } from "react-icons/md";

const LoginForm = () => {
  const [login, setLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [username, setUsername] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !pass || (!login && !username)) {
      setError("Please fill in all required fields.");
      return;
    }

    try {
      if (login) {
        await signInWithEmailAndPassword(auth, email, pass);
      } else {
        await createUserWithEmailAndPassword(auth, email, pass);
        await updateProfile(auth.currentUser, {
          displayName: username
        });
      }
      navigate("/dashboard");
    } catch (err) {
      setError(err.code);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md space-y-6">
        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-md rounded-lg p-8 w-full space-y-6"
        >
          <h2 className="text-3xl font-bold text-center text-gray-900">
            {login ? "Sign In" : "Sign Up"}
          </h2>

          <div className="space-y-4">
            {!login && (
              <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
              />
            )}
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
            />
            <input
              type="password"
              placeholder="Password"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
            />
          </div>

          {error && (
            <div className="text-red-500 rounded-md text-sm flex justify-start items-center gap-0.5">
              <MdErrorOutline/> {error}
            </div>
          )}

          <button
            type="submit"
            className="cursor-pointer w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-md transition duration-200"
          >
            {login ? "Login" : "Create Account"}
          </button>

          <div className="text-center text-sm text-gray-700 mt-4">
            {login ? "Don't have an account?" : "Already have an account?"}{" "}
            <button
              type="button"
              className="cursor-pointer text-blue-600 hover:underline font-semibold"
              onClick={() => {
                setLogin(!login);
                setError("");
                setEmail("");
                setPass("");
                setUsername("");
              }}
            >
              {login ? "Sign up" : "Sign in"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginForm;
