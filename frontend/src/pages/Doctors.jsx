import React, { useContext, useEffect, useState } from 'react'
import {useNavigate, useParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const Doctors = () => {
  const { speciality } = useParams()
  const [filterDoc, setFilterDoc] = useState([])
  const navigate = useNavigate()


  const { doctors } = useContext(AppContext)
  const applyFilter = () => {
    if (speciality) {
      setFilterDoc(doctors.filter(doc => doc.speciality === speciality))
    } else {
      setFilterDoc(doctors)
    }
  }
  useEffect(() => {
    applyFilter()
  }, [doctors, speciality])

  return (
  <div className="py-10">
    <p className="text-gray-600 mb-6">
      Browse through the doctors specialist.
    </p>

    <div className="flex flex-col sm:flex-row items-start gap-6">

      {/* Left Sidebar */}
      <div className="flex sm:flex-col gap-3 text-sm text-gray-600 w-full sm:w-52 overflow-x-auto sm:overflow-visible">

        {[
          "General physician",
          "Gynecologist",
          "Dermatologist",
          "Pediatricians",
          "Neurologist",
          "Gastroenterologist",
        ].map((spec) => (
          <button
            key={spec}
            onClick={() => navigate(`/doctors/${spec}`)}
            className={`w-full text-left px-4 py-3 border rounded-lg transition-all duration-300 ${
              speciality === spec
                ? "bg-blue-50 border-blue-500 text-blue-600"
                : "border-gray-300 hover:border-blue-400"
            }`}
          >
            {spec}
          </button>
        ))}

      </div>

      {/* Doctors Grid */}
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {filterDoc.map((item) => (
          <div
            key={item._id}
            onClick={() => navigate(`/appointment/${item._id}`)}
            className="border border-blue-200 rounded-xl overflow-hidden cursor-pointer hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
          >
            <img
              className="w-full h-64 object-cover bg-blue-50"
              src={item.image}
              alt={item.name}
            />

            <div className="p-4">
              <div className="flex items-center gap-2 text-sm text-green-500">
                <span className="w-2 h-2 rounded-full bg-green-500"></span>
                <p>Available</p>
              </div>

              <h3 className="text-lg font-medium text-gray-800 mt-2">
                {item.name}
              </h3>

              <p className="text-gray-500 text-sm">
                {item.speciality}
              </p>
            </div>
          </div>
        ))}

      </div>

    </div>
  </div>
)
}

export default Doctors
