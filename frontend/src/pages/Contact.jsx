import React from 'react'
import { assets } from '../assets/assets'

const Contact = () => {
  return (
    <div className='p-4 max-w-6xl mx-auto font-sans'>

      {/* Title Header Section - Fixed Nesting */}
      <div className='text-center text-2xl pt-10 text-gray-500 uppercase tracking-wide'>
        CONTACT <span className='text-gray-700 font-semibold'>US</span>
      </div>

      {/* Main Grid Content Layout - Now correctly separated from header */}
      <div className='my-10 flex flex-col md:flex-row gap-12 items-center md:items-start'>
        
        {/* Left Side: Image */}
        <div className='w-full md:w-2/5 shrink-0'>
          <img 
            className='w-full h-auto object-cover rounded-2xl border border-gray-100 shadow-sm'
            src={assets.contact_image} 
            alt="Contact Prescripto" 
          />
        </div>

        {/* Right Side: Information Panels */}
        <div className='flex-1 flex flex-col justify-center gap-6 items-start text-sm text-gray-600 leading-relaxed text-left w-full'>

          <div>
            <b className='text-gray-800 text-base font-semibold uppercase tracking-wide block mb-2'>Our OFFICE</b>
            <p>54709 Willms Station <br /> Suite 350, Washington, USA</p>
          </div>

          <div>
            <p><span className='font-medium text-gray-800'>Tel:</span> (415) 555‑0132</p>
            <p><span className='font-medium text-gray-800'>Email:</span> greatstackdev@gmail.com</p>
          </div>

          <div className='flex flex-col gap-3 items-start mt-2 w-full'>
            <b className='text-gray-800 text-base font-semibold uppercase tracking-wide'>Careers at PRESCRIPTO</b>
            <p>Learn more about our teams and job openings.</p>
            <button className='mt-2 border border-gray-800 text-gray-800 px-8 py-4 text-sm font-medium hover:bg-black hover:text-white hover:border-black transition-colors duration-500 rounded-sm'>
              Explore Jobs
            </button>
          </div>

        </div>

      </div>

    </div>
  )
}

export default Contact