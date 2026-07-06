import React, { useEffect, useRef, useState } from "react";
import imagicon from "./../../assets/logo.png";
import imagicon1 from "./../../assets/search_icon.svg";
import imagicon2 from "./../../assets/bell_icon.svg";
import imagicon3 from "./../../assets/profile_img.png";
import imagicon4 from "./../../assets/caret_icon.svg";
import { useNavigate } from "react-router-dom";
import { auth } from "../../firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";

export default function Navbar() {
  const navRef = useRef();
  const menuRef = useRef();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState(null);

  const navigate = useNavigate();


  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY >= 80) {
        navRef.current.classList.add("bg-black");
      } else {
        navRef.current.classList.remove("bg-black");
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);


  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  return (
    <nav
      ref={navRef}
      className="
      bg-linear-to-b from-black/70 to-transparent
      fixed top-0 left-0 right-0 z-50
      text-white flex justify-between items-center
      px-8 py-4
      transition-all duration-500
    "
    >
      
      {/* LEFT */}
      <div className="flex items-center gap-10 ">
        <img src={imagicon} alt="logo" className="cursor-pointer w-22.5" />
        <ul className="hidden md:flex gap-6 text-sm font-medium">
        <li className="hover:text-gray-300 cursor-pointer">Home</li>
          <li className="hover:text-gray-300 cursor-pointer">TV Shows</li>
          <li className="hover:text-gray-300 cursor-pointer">Movies</li>
          <li className="hover:text-gray-300 cursor-pointer">New & Popular</li>
          <li className="hover:text-gray-300 cursor-pointer">My List</li>
        </ul>
      </div>

      {/* RIGHT */}

      {/* Hamburger Button */}
<div className="md:hidden">
  <button
    onClick={() => setMobileOpen(!mobileOpen)}
    className="text-white text-2xl cursor-pointer"
  >
    ☰
  </button>
</div>
      <div className="hidden md:flex items-center gap-5 text-sm">

        {user ? (
          <div className="flex items-center gap-5">
            <img src={imagicon1} alt="" className="cursor-pointer" />
            <p>Children</p>
            <img src={imagicon2} alt="" className="cursor-pointer" />

            {/* Profile */}
            <div className="relative flex gap-2 items-center" ref={menuRef}>
              <img src={imagicon3} alt="" className="rounded-sm" />

              <img
                src={imagicon4}
                alt=""
                className="cursor-pointer"
                onClick={() => setOpen(!open)}
              />

              {open && (
                <div className="absolute right-0 top-10 w-40 bg-black/90 rounded-md p-3 flex flex-col gap-2">
                  <button className="text-left hover:text-red-400 cursor-pointer">
                    Settings
                  </button>

                  <button
                    onClick={handleLogout}
                    className="text-left hover:text-red-400 cursor-pointer"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        ) : (
          <button
            onClick={() => navigate("/login")}
            className="bg-red-600 px-6 py-1 rounded-sm hover:bg-red-700 transition cursor-pointer"
          >
            Login
          </button>
        )}
      </div>


      {mobileOpen && (
  <div className="md:hidden absolute top-16 left-0 w-full bg-black/95 text-white flex flex-col items-start px-6 py-4 gap-4 z-50">
    
    <p className="cursor-pointer">Home</p>
    <p className="cursor-pointer">TV Shows</p>
    <p className="cursor-pointer">Movies</p>
    <p className="cursor-pointer">New & Popular</p>
    <p className="cursor-pointer">My List</p>

    <hr className="w-full border-gray-600" />

    {user ? (
      <>
        <p className="cursor-pointer">Children</p>
        <button onClick={handleLogout} className="text-red-400">
          Logout
        </button>
      </>
    ) : (
      <button
        onClick={() => navigate("/login")}
        className="bg-red-600 px-4 py-1 rounded-sm"
      >
        Login
      </button>
    )}
  </div>
)}
    </nav>
  );
}