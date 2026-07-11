import React, { useState } from "react";
import { assets } from "../assets/assets";
import { NavLink, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const [showMenu, setshowMenu] = useState(false);
  const [Token, setToken] = useState(true);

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

        {/* Navigation (Desktop) */}
        <ul className="hidden md:flex items-center gap-8 font-medium text-gray-700">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `flex flex-col items-center ${isActive ? "text-blue-600" : "hover:text-blue-600"}`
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
              `flex flex-col items-center ${isActive ? "text-blue-600" : "hover:text-blue-600"}`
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
              `flex flex-col items-center ${isActive ? "text-blue-600" : "hover:text-blue-600"}`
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
              `flex flex-col items-center ${isActive ? "text-blue-600" : "hover:text-blue-600"}`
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

        {/* User Profile / Login Button */}
        <div className="flex items-center gap-4">
          {Token ? (
            <div className="flex items-center text-gray-600 gap-2 cursor-pointer group relative">
              <img className="w-8 rounded-full" src={assets.profile_pic} alt="profile" />
              <img className="w-2.5" src={assets.dropdown_icon} alt="dropdown" />

              {/* Dropdown Menu */}
              <div className="absolute top-full right-0 pt-4 hidden group-hover:block z-20">
                <div className="mt-1 min-w-48 bg-stone-100 rounded-lg shadow-lg flex flex-col gap-3 p-4 text-sm">
                  <p onClick={() => navigate('/my-profile')} className="cursor-pointer hover:text-black">My Profile</p>
                  <p onClick={() => navigate('/my-appointments')} className="cursor-pointer hover:text-black">My Appointments</p>
                  <p onClick={() => setToken(false)} className="cursor-pointer hover:text-black">Logout</p>
                </div>
              </div>
            </div>
          ) : (
            <button
              onClick={() => navigate("/login")}
              className="hidden md:block bg-blue-600 text-white px-8 py-3 rounded-full font-medium hover:bg-blue-700 transition-all duration-300 cursor-pointer"
            >
              Create Account
            </button>
          )}

          {/* Menu Icon for Mobile */}
          <img 
            onClick={() => setshowMenu(true)} 
            className="w-6 md:hidden cursor-pointer" 
            src={assets.menu_icon} 
            alt="menu" 
          />
        </div>

        {/* --------- Mobile Menu -------- */}
        <div 
          className={`fixed top-0 bottom-0 right-0 z-20 overflow-hidden bg-white transition-all duration-300 md:hidden ${
            showMenu ? "w-full" : "w-0"
          }`}
        >
          <div className="flex items-center justify-between px-5 py-6 border-b border-gray-200">
            <img className="w-36" src={assets.logo} alt="logo" />
            <img 
              onClick={() => setshowMenu(false)} 
              className="w-7 cursor-pointer" 
              src={assets.cross_icon} 
              alt="close" 
            />
          </div>
          
          <ul className="flex flex-col items-center gap-4 mt-5 px-5 text-lg font-medium">
            <NavLink onClick={() => setshowMenu(false)} to="/"><li className="px-4 py-2 rounded inline-block">HOME</li></NavLink>
            <NavLink onClick={() => setshowMenu(false)} to="/doctors"><li className="px-4 py-2 rounded inline-block">ALL DOCTORS</li></NavLink>
            <NavLink onClick={() => setshowMenu(false)} to="/about"><li className="px-4 py-2 rounded inline-block">ABOUT</li></NavLink>
            <NavLink onClick={() => setshowMenu(false)} to="/contact"><li className="px-4 py-2 rounded inline-block">CONTACT</li></NavLink>
          </ul>
        </div>

      </div>
    </div>
  );
}

export default Navbar;