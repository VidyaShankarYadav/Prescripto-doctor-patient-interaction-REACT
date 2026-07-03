import React from "react";
import { assets } from "../assets/assets";

const Header = () => {
  return (
    <div className="flex flex-col-reverse md:flex-row bg-blue-400 rounded-lg px-6 md:px-10 lg:px-20 overflow-hidden">

      {/* Left Side */}
      <div className="md:w-1/2 flex flex-col items-start justify-center gap-6 py-10 md:py-20">

        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
          Book Appointment <br />
          With Trusted Doctors
        </h1>

        <div className="flex items-center gap-4">
          <img
            className="w-24"
            src={assets.group_profiles}
            alt=""
          />

          <p className="text-white text-sm md:text-base">
            Simply browse through our extensive list of trusted doctors,
            <br className="hidden sm:block" />
            schedule your appointment hassle-free.
          </p>
        </div>

        <a
          href="#speciality"
          className="flex items-center gap-2 bg-white text-gray-700 px-8 py-3 rounded-full text-sm font-medium hover:scale-105 transition-all duration-300"
        >
          Book Appointment
          <img className="w-3" src={assets.arrow_icon} alt="" />
        </a>
      </div>

      {/* Right Side */}
      <div className="md:w-1/2 relative flex justify-center items-end">
        <img
          className="w-full max-w-md md:max-w-lg lg:max-w-xl"
          src={assets.header_img}
          alt=""
        />
      </div>

    </div>
  );
};

export default Header;