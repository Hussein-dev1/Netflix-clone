import React, { useState } from "react";
import imagicon from "./../../assets/logo.png";
import imagicon1 from "./../../assets/background_banner.jpg";
import { Link, useNavigate } from "react-router-dom";
import { signup } from "../../firebase";

export default function Signup() {
  const [checked, setChecked] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  async function handleSignup(e) {
    e.preventDefault();
  
    try {
      const user = await signup(name, email, password);
  
      if (user) {
        navigate("/Login");
      }
  
    } catch (error) {
      console.log("Signup error:", error.message);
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

      {/* Signup Box */}
      <div className="absolute inset-0 flex items-center justify-center z-10">

        <div className="bg-black/80 p-14 rounded-md text-white w-90">

          <h2 className="text-2xl font-bold mb-4">Sign Up</h2>

          <form
            onSubmit={handleSignup}
            className="mt-6 text-gray-400 p-3 flex flex-col justify-center items-center"
          >

            {/* Name */}
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-gray-600/60 w-70 p-2 mb-5"
            />

            {/* Email */}
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-gray-600/60 w-70 p-2 mb-5"
            />

            {/* Password */}
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-gray-600/60 w-70 p-2"
            />

            {/* Submit */}
            <button
              type="submit"
              className="bg-red-600 p-2 w-70 rounded-sm mt-5 text-white cursor-pointer "
            >
              Sign Up
            </button>

          </form>

          {/* Link */}
          <p className="mt-7 text-sm text-gray-500">
            Already have an account?{" "}
            <Link to="/login" className="text-white">
              Sign In
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
}