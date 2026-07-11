import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'
import { useNavigate } from 'react-router-dom'

const RelatedDoctors = ({speciality,docId}) => {

const {doctors}=useContext(AppContext)

const navigate=useNavigate()

const [relDoc,SetRelDoc]=useState([])

useEffect(() => {
  if (doctors.length > 0 && speciality) { 
    const doctorsData=doctors.filter((doc)=> doc.speciality===speciality && doc._id !== docId )
    SetRelDoc(doctorsData)
    console.log("Doctors loaded:", doctors);
  }
}, [doctors])


  return (
   <div className="flex flex-col items-center gap-4 my-16 text-gray-900 md:mx-10">
      <h1 className="text-3xl font-medium">Related Doctors</h1>

      <p className="sm:w-1/3 text-center text-sm text-gray-600">
        Simply browse through our extensive list of trusted doctors.
      </p>

      <div className="w-full grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 pt-5 px-3 sm:px-0">
        {relDoc.slice(0,5).map((item, index) => (
          <div onClick={()=>{navigate(`/appointment/${item._id}`); scrollTo(0,0)}}
            key={index}
            className="border border-blue-200 rounded-xl overflow-hidden cursor-pointer hover:-translate-y-2 hover:shadow-lg transition-all duration-300"
          >
            <img
              className="w-full bg-blue-50 object-cover"
              src={item.image}
              alt={item.name}
            />

            <div className="p-4">
              <div className="flex items-center gap-2 text-sm text-green-500 mb-2">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                <p>Available</p>
              </div>

              <h2 className="text-lg font-medium text-gray-800">
                {item.name}
              </h2>

              <p className="text-sm text-gray-500">
                {item.speciality}
              </p>
            </div>
          </div>
        ))}
      </div>

      <button className="mt-8 px-8 py-3 bg-blue-100 text-gray-700 rounded-full hover:bg-blue-200 transition">
        More
      </button>
    </div>
  )
}

export default RelatedDoctors