import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import LoginImage from "../assets/ChatGPT Image Nov 17, 2025, 01_12_39 PM.png";

export default function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [usernameError, setUsernameError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  
  const handleUsernameChange = (e) => {
    const value = e.target.value;
    setUsername(value);

    if (!value.endsWith("@gmail.com")) {
      setUsernameError("* Username must end with @gmail.com");
    } else {
      setUsernameError("");
    }
  };

  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);

    if (value.length < 5) {
      setPasswordError("* Password must be at least 5 characters");
    } else {
      setPasswordError("");
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();

    if (usernameError || passwordError || username === "" || password === "") {
      toast.error("Fix the errors before login!", { position: "top-center" });
      return;
    }

    toast.success("Login Successful!", { position: "top-center" });

    setTimeout(() => {
      navigate("/dashboard");
    }, 1500);
  };

  return (
    <div
      className="h-screen w-screen flex overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #ff3b3b, #fff7e6, #ffe27c)",
      }}
    >
      <ToastContainer />

     
      <div className="w-1/2 h-screen flex flex-col items-center justify-center px-10 text-center overflow-hidden">
        <img
          src={LoginImage}
          alt="Masala"
          className="w-[80%] drop-shadow-2xl mb-4 rounded-xl"
        />

        <p className="text-gray-800 text-2xl font-bold">
        Every pinch brings the real taste home. Your kitchen’s new secret ingredient – Everuchi Masala.🍽️
        </p>

        <p className="text-gray-700 text-lg mt-2">
          Spice that speaks quality
          <span className="text-red-600 font-bold"> 🍲👨‍🍳</span>
        </p>
      </div>

      
      <div className="w-1/2 h-screen flex items-center justify-center">
        <div className="w-full max-w-md bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl p-10 border border-white/30">
          <h1 className="text-4xl font-extrabold text-yellow-500 text-center">
            Everuchi
          </h1>

          <h2 className="text-xl font-semibold text-gray-800 text-center mt-2">
            Welcome Back, Admin 👋
          </h2>

          <p className="text-gray-500 text-center mb-6">
            Log in to your{" "}
            <span className="font-semibold bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-blue-500">
              Everuchi Masala.
            </span>
          </p>

          <form onSubmit={handleLogin} className="space-y-5">
         
            <div>
              <label className="text-gray-700 font-medium">Username</label>
              <input
                type="text"
                placeholder="Enter Username"
                className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none shadow-sm"
                value={username}
                onChange={handleUsernameChange}
              />
              {usernameError && (
                <p className="text-red-600 text-sm mt-1">{usernameError}</p>
              )}
            </div>

            
            <div>
              <label className="text-gray-700 font-medium">Password</label>
              <input
                type="password"
                placeholder="Enter Password"
                className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none shadow-sm"
                value={password}
                onChange={handlePasswordChange}
              />
              {passwordError && (
                <p className="text-red-600 text-sm mt-1">{passwordError}</p>
              )}
            </div>

          
            <button
              type="submit"
              className="w-full bg-yellow-400 hover:bg-red-500 transition-all duration-300 text-white py-2 rounded-lg font-semibold shadow-md"
            >
              Login
            </button>
          </form>

          <p className="text-center text-gray-500 text-sm mt-6">
            © 2025 Everuchi. Made with Taste for ❤️ Spicy Lovers.
          </p>
        </div>
      </div>
    </div>
  );
}
