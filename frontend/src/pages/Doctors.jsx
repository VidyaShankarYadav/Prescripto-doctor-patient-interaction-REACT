import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const Doctors = () => {
  const { speciality } = useParams();
  const { doctors } = useContext(AppContext);

  const [filterDoc, setFilterDoc] = useState([]);
  const [showFilters, setShowFilters] = useState(false); // Mobile filter toggle state
  const navigate = useNavigate();

  useEffect(() => {
    if (speciality) {
      setFilterDoc(
        doctors.filter((doc) => doc.speciality === speciality)
      );
    } else {
      setFilterDoc(doctors);
    }
  }, [doctors, speciality]);

  const specialities = [
    "General physician",
    "Gynecologist",
    "Dermatologist",
    "Pediatricians",
    "Neurologist",
    "Gastroenterologist",
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Heading */}
      <div className="mb-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Find Your Doctor
          </h1>
          <p className="text-gray-500 mt-2">
            Browse through our experienced specialists and book appointments instantly.
          </p>
        </div>
        
        {/* Mobile Filter Button */}
        <button 
          onClick={() => setShowFilters(prev => !prev)}
          className={`lg:hidden px-5 py-2.5 rounded-xl border font-medium text-sm transition-all duration-300 flex items-center gap-2 ${
            showFilters 
              ? "bg-gray-800 text-white border-gray-800" 
              : "bg-white text-gray-700 border-gray-300 hover:border-blue-500"
          }`}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
          </svg>
          {showFilters ? "Hide Filters" : "Show Filters"}
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <div className={`lg:w-64 w-full transition-all duration-300 ${showFilters ? "block" : "hidden lg:block"}`}>
          <div className="sticky top-24">
            <h2 className="font-semibold text-lg mb-4 text-gray-700 hidden lg:block">
              Specialities
            </h2>

            <div className="flex flex-col gap-3">
              <button
                onClick={() => {
                  navigate("/doctors");
                  setShowFilters(false); // Auto-close filter panel on mobile selection
                }}
                className={`w-full text-left px-4 py-3 rounded-xl border transition-all duration-300 ${
                  !speciality
                    ? "bg-blue-600 text-white border-blue-600 shadow-md"
                    : "border-gray-300 hover:border-blue-500 hover:bg-blue-50"
                }`}
              >
                All Doctors
              </button>

              {specialities.map((spec) => (
                <button
                  key={spec}
                  onClick={() => {
                    navigate(`/doctors/${spec}`);
                    setShowFilters(false); // Auto-close filter panel on mobile selection
                  }}
                  className={`w-full text-left px-4 py-3 rounded-xl border transition-all duration-300 ${
                    speciality === spec
                      ? "bg-blue-600 text-white border-blue-600 shadow-md"
                      : "border-gray-300 hover:border-blue-500 hover:bg-blue-50"
                  }`}
                >
                  {spec}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Doctors Grid */}
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
          {filterDoc.length > 0 ? (
            filterDoc.map((item) => (
              <div
                key={item._id}
                onClick={() => navigate(`/appointment/${item._id}`)}
                className="group bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
              >
                <div className="overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-72 object-cover bg-blue-50 group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="w-3 h-3 rounded-full bg-green-500"></span>
                    <span className="text-green-600 text-sm font-medium">
                      Available
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold text-gray-800">
                    {item.name}
                  </h3>

                  <p className="text-gray-500 mt-1">
                    {item.speciality}
                  </p>

                  <button className="mt-5 w-full bg-blue-600 text-white py-2.5 rounded-lg font-medium group-hover:bg-blue-700 transition-colors">
                    Book Appointment
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-12 text-gray-500">
              No doctors found matching this specialty.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Doctors;