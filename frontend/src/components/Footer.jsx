import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'

const Footer = () => {
    const navigate = useNavigate();

    return (
        <div className='md:mx-10'>
            <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>

                {/* Left Section */}
                <div>
                    <img className='mb-5 w-40 cursor-pointer' src={assets.logo} alt="Logo" onClick={() => navigate('/')} />
                    <p className='w-full md:w-2/3 text-gray-600 leading-6'>
                        Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
                    </p>
                </div>

                {/* Middle Section */}
                <div>
                    <p className='text-xl font-medium mb-5 text-gray-800'>COMPANY</p>
                    <ul className='flex flex-col gap-2 text-gray-600'>
                        <li onClick={() => navigate('/')} className='cursor-pointer hover:text-blue-600 transition-colors'>Home</li>
                        <li onClick={() => navigate('/about')} className='cursor-pointer hover:text-blue-600 transition-colors'>About Us</li>
                        <li onClick={() => navigate('/contact')} className='cursor-pointer hover:text-blue-600 transition-colors'>Contact Us</li>
                        <li onClick={() => navigate('/privacy-policy')} className='cursor-pointer hover:text-blue-600 transition-colors'>Privacy Policy</li>
                    </ul>
                </div>

                {/* Right Section */}
                <div>
                    <p className='text-xl font-medium mb-5 text-gray-800'>GET IN TOUCH</p>
                    <ul className='flex flex-col gap-2 text-gray-600'>
                        <li className='hover:text-black transition-colors'>+1-212-456-7890</li>
                        <li>
                            <a href="mailto:greatstackdev@gmail.com" className='hover:text-blue-600 transition-colors'>
                                greatstackdev@gmail.com
                            </a>
                        </li>
                    </ul>
                </div>

            </div>

            {/* Copyright Text */}
            <div className='text-gray-500'>
                <hr className='border-gray-200' />
                <p className='py-5 text-sm text-center'>Copyright © 2026 Prescripto - All Rights Reserved.</p>
            </div>
        </div>
    )
}

export default Footer