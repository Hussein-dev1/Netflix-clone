import React, { useState } from "react";
import imagicon from "./../../assets/logo.png";
import imagicon1 from "./../../assets/background_banner.jpg";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../../firebase";
import { ToastContainer, toast } from 'react-toastify';

export default function Login() {
  const [checked, setChecked] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const notify = () => toast("Wow so easy!");


  const navigate = useNavigate();

  async function handleLogin(e) {
    e.preventDefault();

    try {
      await login(email, password);
      toast.success("Login successful");
      setTimeout(() => {
        navigate("/");
      }, 2000);
    } catch (error) {
      console.log("Login error:", error.message);
      toast.error("Wrong email or password ");
    }
  }

  return (
    <div className="relative w-full h-screen">

      {/* Background */}
      <img
        src={imagicon1}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Navbar */}
      <div className="fixed top-0 left-0 right-0 z-10 flex justify-between items-center px-8 py-4 bg-linear-to-b from-black/70 to-transparent">
        <img src={imagicon} alt="logo" className="cursor-pointer w-24" />
      </div>

      {/* Login Box */}
      <div className="absolute inset-0 flex items-center justify-center z-10">

        <div className="bg-black/80 p-14 rounded-md text-white w-90">

          <h2 className="text-2xl font-bold mb-4">Sign In</h2>

          <form
            onSubmit={handleLogin}
            className="mt-6 p-3 flex flex-col justify-center items-center"
          >

            {/* Email */}
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-gray-600/60 w-70 p-2 mb-7"
            />

            {/* Password */}
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-gray-600/60 w-70 p-2"
            />

            {/* Button */}
            <button
              type="submit"
              className="bg-red-600 p-2 w-70 rounded-sm mt-5 cursor-pointer"
            >
              Login
            </button>
            <ToastContainer theme="dark"/>
          </form>

          {/* Remember + Help */}
          <div className="flex justify-between  mt-3 w-70 -ml-2.5">

            <div
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => setChecked(!checked)}
            >
              <div
                className={`w-5 h-5 border-2 rounded flex items-center justify-center ${
                  checked ? "bg-red-600 border-red-600" : "border-gray-400"
                }`}
              >
                {checked && <span className="text-white text-xs">✓</span>}
              </div>

              <span className="text-gray-300 text-sm">
                Remember me
              </span>
            </div>

            <p>Need Help?</p>
          </div>

          {/* Signup */}
          <p className="mt-7 text-sm text-gray-500">
            New to Netflix?{" "}
            <Link to="/signup" className="text-white">
              Sign Up Now
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
}