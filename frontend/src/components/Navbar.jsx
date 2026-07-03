import React, { useState } from "react";
import { assets } from "../assets/assets";
import { NavLink, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const [showMenu, setshowMenu] = useState(false)
  const [Token, setToken] = useState(true)

  return (
    <div className="max-w-7xl mx-auto px-4">
      <div className="flex items-center justify-between py-4 border-b border-gray-300">

        {/* Logo */}
        <img
          src={assets.logo}
          alt="logo"
          className="w-40 cursor-pointer"
          onClick={() => navigate("/")}
        />

        {/* Navigation */}
        <ul className="hidden md:flex items-center gap-8 font-medium text-gray-700">

          <NavLink
            to="/"
            className={({ isActive }) =>
              `flex flex-col items-center ${isActive ? "text-blue-600" : "hover:text-blue-600"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <li>Home</li>
                {isActive && (
                  <hr className="w-1/2 h-0.5 bg-blue-600 border-none rounded-full mt-1" />
                )}
              </>
            )}
          </NavLink>

          <NavLink
            to="/doctors"
            className={({ isActive }) =>
              `flex flex-col items-center ${isActive ? "text-blue-600" : "hover:text-blue-600"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <li>All Doctors</li>
                {isActive && (
                  <hr className="w-1/2 h-0.5 bg-blue-600 border-none rounded-full mt-1" />
                )}
              </>
            )}
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              `flex flex-col items-center ${isActive ? "text-blue-600" : "hover:text-blue-600"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <li>About</li>
                {isActive && (
                  <hr className="w-1/2 h-0.5 bg-blue-600 border-none rounded-full mt-1" />
                )}
              </>
            )}
          </NavLink>

          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `flex flex-col items-center ${isActive ? "text-blue-600" : "hover:text-blue-600"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <li>Contact</li>
                {isActive && (
                  <hr className="w-1/2 h-0.5 bg-blue-600 border-none rounded-full mt-1" />
                )}
              </>
            )}
          </NavLink>

        </ul>

        {/* Create Account Button (Desktop Only) */}
        <div>
          {
            Token
              ? <div className="flex items-center text-gray-600 gap-2 cursor-pointer group relative">
                <img className="w-8 rounded-full" src={assets.profile_pic} alt="" />
                <img className="w-2.5" src={assets.dropdown_icon} alt="" />

                <div className="absolute top-full right-0 pt-4 hidden group-hover:block z-20">
                  <div className="mt-1 min-w-48 bg-stone-100 rounded-lg shadow-lg flex flex-col gap-3 p-4">
                    <p onClick={()=> navigate('my-profile')} className="cursor-pointer hover:text-black">My Profile</p>
                    <p onClick={()=> navigate('my-Appontments')} className="cursor-pointer hover:text-black">My Appointment</p>
                    <p onClick={()=> setToken(false)} className="cursor-pointer hover:text-black">Logout</p>
                  </div>
                </div>
              </div>


              : <button
                onClick={() => navigate("/login")}
                className="hidden md:block bg-blue-600 text-white px-8 py-3 rounded-full font-medium hover:bg-blue-700 transition-all duration-300 cursor-pointer"
              >
                Create Account
              </button>
          }

        </div>

      </div>
    </div>
  );
}

export default Navbar;