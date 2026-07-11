import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { assets } from "../assets/assets";
import RelatedDoctors from "../components/RelatedDoctors"; 

const Appointment = () => {
  const { docId } = useParams();
  const { doctors, currencySymbol } = useContext(AppContext);
  
  const daysOfWeek = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

  const [docInfo, setDocInfo] = useState(null);
  const [docSlot, setDocSlot] = useState([]);
  const [slotIndex, setSlotIndex] = useState(0);
  const [slotTime, setSlotTime] = useState('');

  const fetchDocInfo = () => {
    // String casting safely prevents type mismatch issues if ID is a number
    const doctor = doctors.find((doc) => String(doc._id) === String(docId));
    setDocInfo(doctor);
  };

  const getAvailableSlot = async () => {
    setDocSlot([]);
    let today = new Date();

    for (let i = 0; i < 7; i++) {
      let currentDate = new Date(today);
      currentDate.setDate(today.getDate() + i);

      let endTime = new Date(currentDate);
      endTime.setHours(21, 0, 0, 0);

      if (today.getDate() === currentDate.getDate()) {
        currentDate.setHours(currentDate.getHours() > 10 ? currentDate.getHours() + 1 : 10);
        currentDate.setMinutes(currentDate.getMinutes() > 30 ? 30 : 0);
      } else {
        currentDate.setHours(10, 0, 0, 0);
      }

      let timeSlot = [];

      while (currentDate < endTime) {
        let formattedTime = currentDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        timeSlot.push({
          datetime: new Date(currentDate),
          time: formattedTime
        });

        currentDate.setMinutes(currentDate.getMinutes() + 30);
      }

      setDocSlot(prev => [...prev, timeSlot]);
    }
  };

  useEffect(() => {
    if (doctors && doctors.length > 0) {
      fetchDocInfo();
    }
  }, [doctors, docId]);

  useEffect(() => {
    if (docInfo) {
      getAvailableSlot();
    }
  }, [docInfo]);

  // Loading State handler to prevent layout shifts or breaking UI elements
  if (!docInfo) {
    return (
      <div className="flex items-center justify-center min-h-[60vh] text-gray-500 font-medium">
        Loading doctor profile...
      </div>
    );
  }

  return (
    <div className='p-4 max-w-6xl mx-auto mt-6 font-sans'>
      
      {/* -------- Doctor Info Profile Grid ---------- */}
      <div className='flex flex-col sm:flex-row gap-6 items-start'>
        
        {/* Left Side: Image container matching Figma background */}
        <div className="w-full sm:w-72 bg-[#5F6FFF] rounded-2xl flex items-center justify-center overflow-hidden shrink-0">
          <img className="w-full h-auto object-cover" src={docInfo?.image} alt={docInfo?.name || "Doctor"} />
        </div>

        {/* Right Side: Info Panel Card */}
        <div className="flex-1 border border-gray-300 rounded-2xl p-8 bg-white min-h-72">
          <h1 className="flex items-center gap-2 text-3xl font-medium text-gray-800">
            {docInfo?.name}
            <img className="w-5 h-5" src={assets.verified_icon} alt="Verified" />
          </h1>

          <div className="flex items-center gap-2 text-base mt-2 text-gray-500">
            <p>{docInfo?.degree} - {docInfo?.speciality}</p>
            <span className="py-0.5 px-3 border border-gray-400 text-xs rounded-full">{docInfo?.experience || "2 Years"}</span>
          </div>

          <div className="mt-4">
            <p className="flex items-center gap-1.5 text-sm font-medium text-gray-800">
              About <img className="w-3.5 h-3.5" src={assets.info_icon} alt="Info" />
            </p>
            <p className="text-sm text-gray-500 leading-relaxed max-w-162.5 mt-1.5">{docInfo?.about}</p>
          </div>

          <div className="mt-6">
            <p className="text-gray-500 text-lg">
              Appointment fee: <span className="text-gray-800 font-semibold">{currencySymbol}{docInfo?.fees || "50"}</span>
            </p>
          </div>
        </div>
      </div>

      {/* ----------- Booking Slots Section ------------ */}
      <div className="sm:ml-80 mt-10">
        <p className="text-gray-600 font-medium text-lg mb-5">Booking slots</p>
        
        {/* Day Selector List - Uses raw Tailwind configuration strings to hide system scrollbars natively */}
        <div className="flex gap-4 overflow-x-auto pb-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-none">
          {docSlot.length > 0 && docSlot.map((item, index) => (
            <button 
              key={index} 
              onClick={() => setSlotIndex(index)} 
              className={`flex-none w-16 h-24 flex flex-col items-center justify-center rounded-full border transition-all duration-200 ${
                slotIndex === index 
                  ? 'bg-[#5F6FFF] text-white border-[#5F6FFF] shadow-md shadow-indigo-100' 
                  : 'border-gray-300 text-gray-600 bg-white hover:border-gray-400'
              }`}
            >
              <span className="text-xs font-medium uppercase tracking-wider">
                {item[0] && daysOfWeek[item[0].datetime.getDay()]}
              </span>
              <span className="text-lg font-bold mt-1">
                {item[0] && item[0].datetime.getDate()}
              </span>
            </button>
          ))}
        </div>

        {/* Time Selector Pills - Uses raw Tailwind configuration strings to hide system scrollbars natively */}
        <div className="flex items-center gap-3 w-full overflow-x-auto mt-4 pb-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-none">
          {docSlot.length > 0 && docSlot[slotIndex]?.map((item, index) => (
            <button 
              key={index} 
              onClick={() => setSlotTime(item.time)} 
              className={`px-5 py-2.5 text-sm rounded-full border transition-all whitespace-nowrap ${
                slotTime === item.time 
                  ? 'bg-[#5F6FFF] text-white border-[#5F6FFF]' 
                  : 'border-gray-300 text-gray-500 bg-white hover:border-gray-400'
              }`}
            >
              {item.time.toLowerCase()}
            </button>
          ))}
        </div>

        {/* Action Button */}
        <div className="mt-10">
          <button className="w-full sm:w-auto bg-[#5F6FFF] text-white px-14 py-4 rounded-full text-sm font-medium hover:bg-indigo-700 active:scale-[0.98] transition-all shadow-md shadow-indigo-100">
            Book an appointment
          </button>
        </div>

        {/* Listing Related Doctors Section - Safely placed below with protection criteria met */}
        <div className="mt-16">
          <RelatedDoctors docId={docId} speciality={docInfo.speciality} />
        </div>

      </div>

    </div>
  );
};

export default Appointment;