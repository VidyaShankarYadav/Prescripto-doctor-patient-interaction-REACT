import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom';
const Banner = () => {
const navigate = useNavigate()

    return (
        <div className='flex bg-primary bg-blue-500 rounded-lg px-6 sm:px-14 lg:px-12 my-20 md:mx-10'>


            {/* {left side }   */}
            <div className='flex-1 py-8 sm:py-10 md:py-16 lg:pl-5'>
                <div className='flex flex-col gap-2 sm:gap-4'>
                    <p className='text-2xl font-bold text-white'>Book Appointment</p>
                    <p className='text-white'>With 100+ Trusted Doctors</p>
                </div>
                <button onClick={() => {navigate('/login'); scrollTo(0,0)}} className='bg-white text-sm sm:text-base text-gray-600 py-2 px-6 rounded-full mt-6 hover:scale-105 transition-all cursor-pointer'>Create Account</button>
            </div>




            {/* {right side} */}
            <div className='hidden md:block md:w-1/2 lg:w-92.5 relative'>
                <img className='w-full absolute bottom-0 right-0 max-w-md' src={assets.appointment_img} alt="" />
            </div>

        </div>
    )
}

export default Banner
