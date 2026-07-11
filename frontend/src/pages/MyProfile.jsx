import React, { useState } from 'react';
import { assets } from "../assets/assets";

const MyProfile = () => {
  const [userData, setUserData] = useState({
    name: 'Edward Vincent',
    image: assets.profile_pic,
    email: 'edwardvincent@gmail.com',
    phone: '+01 123 4567 890',
    address: {
      street: '123 Main Street',
      city: 'New York',
      pincode: '10001',
      country: 'USA'
    },
    birthDate: '1990-01-01',
    gender: 'Male'
  });

  const [isEdit, setIsEdit] = useState(false);

  return (
    <div className='max-w-lg flex flex-col gap-4 text-sm bg-white p-6 md:p-8 rounded-xl shadow-sm border border-gray-100'>
      
      {/* Profile Image & Name */}
      <div className='flex flex-col items-start gap-3'>
        <img className='w-32 h-32 rounded-lg object-cover border border-gray-200 shadow-inner' src={userData.image} alt="Profile" />
        {isEdit ? (
          <input 
            className='bg-gray-50 text-3xl font-medium max-w-full mt-2 px-2 py-1 rounded border border-gray-300 focus:outline-blue-500' 
            type="text" 
            value={userData.name} 
            onChange={e => setUserData(prev => ({ ...prev, name: e.target.value }))} 
          />
        ) : (
          <h1 className='font-semibold text-3xl text-neutral-800 mt-2'>{userData.name}</h1>
        )}
      </div>

      <hr className='bg-zinc-200 h-px border-none my-2'/>
      
      {/* Contact Information */}
      <div>
        <p className='text-neutral-500 font-medium tracking-wide text-xs uppercase mb-3'>Contact Information</p>
        <div className='grid grid-cols-[1fr_3fr] gap-y-3 items-center text-neutral-700'>
          <p className='font-medium text-neutral-500'>Email id:</p>
          <p className='text-blue-600 font-medium break-all'>{userData.email}</p>

          <p className='font-medium text-neutral-500'>Phone:</p>
          {isEdit ? (
            <input 
              className='bg-gray-50 border border-gray-300 rounded px-2 py-1 max-w-xs focus:outline-blue-500' 
              type="text" 
              value={userData.phone} 
              onChange={e => setUserData(prev => ({ ...prev, phone: e.target.value }))} 
            />
          ) : (
            <p className='text-blue-500 font-medium'>{userData.phone}</p>
          )}

          <p className='font-medium text-neutral-500 self-start mt-1'>Address:</p>
          {isEdit ? (
            <div className='flex flex-col gap-2 max-w-xs'>
              <input 
                className='bg-gray-50 border border-gray-300 rounded px-2 py-1 focus:outline-blue-500'
                type="text"
                placeholder="Street"
                value={userData.address.street}
                onChange={(e) => setUserData(prev => ({
                  ...prev,
                  address: { ...prev.address, street: e.target.value }
                }))}
              />
              <input 
                className='bg-gray-50 border border-gray-300 rounded px-2 py-1 focus:outline-blue-500'
                type="text"
                placeholder="City"
                value={userData.address.city}
                onChange={(e) => setUserData(prev => ({
                  ...prev,
                  address: { ...prev.address, city: e.target.value }
                }))}
              />
            </div>
          ) : (
            <p className='text-neutral-600 leading-relaxed'>
              {userData.address.street}
              <br />
              {userData.address.city}, {userData.address.pincode}, {userData.address.country}
            </p>
          )}
        </div>
      </div>

      {/* Basic Information */}
      <div>
        <p className='text-neutral-500 font-medium tracking-wide text-xs uppercase mb-3'>Basic Information</p>
        <div className='grid grid-cols-[1fr_3fr] gap-y-3 items-center text-neutral-700'>
          <p className='font-medium text-neutral-500'>Gender:</p>
          {isEdit ? (
            <select 
              className='bg-gray-50 border border-gray-300 rounded px-2 py-1 max-w-xs focus:outline-blue-500' 
              onChange={(e) => setUserData(prev => ({ ...prev, gender: e.target.value }))} 
              value={userData.gender}
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          ) : (
            <p className='text-neutral-600'>{userData.gender}</p>
          )}

          <p className='font-medium text-neutral-500'>Birth Date:</p>
          {isEdit ? (
            <input 
              className='bg-gray-50 border border-gray-300 rounded px-2 py-1 max-w-xs focus:outline-blue-500' 
              type="date" 
              value={userData.birthDate} 
              onChange={e => setUserData(prev => ({ ...prev, birthDate: e.target.value }))} 
            />
          ) : (
            <p className='text-neutral-600'>{userData.birthDate}</p>
          )}
        </div>
      </div>

      {/* Action Button */}
      <div className='mt-6'>
        {isEdit ? (
          <button 
            className='px-6 py-2 border border-blue-600 text-blue-600 font-medium rounded-full hover:bg-blue-600 hover:text-white transition-all duration-200 shadow-sm'
            onClick={() => setIsEdit(false)}
          >
            Save Information
          </button>
        ) : (
          <button 
            className='px-8 py-2 border border-gray-300 text-gray-700 font-medium rounded-full hover:bg-gray-50 transition-all duration-200 shadow-sm'
            onClick={() => setIsEdit(true)}
          >
            Edit
          </button>
        )}
      </div>

    </div>
  );
};

export default MyProfile;