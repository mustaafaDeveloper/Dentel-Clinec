import React from 'react'
import { FaUserDoctor } from "react-icons/fa6";
import { HiMiniCalendarDateRange } from "react-icons/hi2";
import { FaTooth } from "react-icons/fa6";
import { PiToothFill } from "react-icons/pi";
import { IoIosCheckmarkCircle } from "react-icons/io";

const AppoientmentBanner = () => {
    return (
        <div className='w-full text-[13px] lg:text-sm flex md:gap-4 gap-2 flex-wrap sm:flex-nowrap justify-center sm:justify-normal my-5 font-Vazirmatn-Regular text-sm'>
            <div className="relative w-40 flex items-center">
                <HiMiniCalendarDateRange className="absolute right-2.5 text-xl text-Secondary-Blue pointer-events-none" />
                <select
                    defaultValue=""
                    className="w-full pr-8 bg-white rounded-[10px] shadow-[0_0_20px_var(--color-Gray-200)] border-2 border-Light-Blue py-1.5 outline-none"
                >
                    <option value="" disabled >انتخاب تاریخ</option>
                    <option value="" disabled className='bg-Secondary-Blue text-white '>انتخاب تاریخ</option>
                </select>
            </div>
            <div className='w-40 flex items-center relative'>
                <FaUserDoctor className='text-xl text-Secondary-Blue pointer-events-none absolute right-2.5' />
                <select
                    defaultValue=""
                    className='w-full pr-8 bg-white rounded-[10px] shadow-[0_0_20px_var(--color-Gray-200)] border-2 border-Light-Blue py-1.5 outline-none'
                >
                    <option value="" disabled>همه داکتران</option>
                    <option value="" disabled className='bg-Secondary-Blue text-white '>همه داکتران</option>
                </select>
            </div>
            <div className='w-40 flex items-center relative'>
                <FaTooth className='text-xl text-Secondary-Blue pointer-events-none absolute right-2.5' />
                <select
                    defaultValue=""
                    className='w-full pr-8 bg-white rounded-[10px] shadow-[0_0_20px_var(--color-Gray-200)] border-2 border-Light-Blue py-1.5 outline-none'
                >
                    <option value="" disabled>همه بیماران</option>
                    <option value="" disabled className='bg-Secondary-Blue text-white '>همه داکتران</option>
                </select>
            </div>
            <div className='w-40 flex items-center relative'>
                <PiToothFill className='text-xl text-Secondary-Blue pointer-events-none absolute right-2.5' />
                <select
                    defaultValue=""
                    className='w-full pr-8 bg-white rounded-[10px] shadow-[0_0_20px_var(--color-Gray-200)] border-2 border-Light-Blue py-1.5 outline-none'
                >
                    <option value="" disabled>همه خدمات</option>
                    <option value="" disabled className='bg-Secondary-Blue text-white '>همه داکتران</option>
                </select>
            </div>
            <div className='w-40 flex items-center relative'>
                <IoIosCheckmarkCircle className='text-xl text-Success shadow-[0_0_20px_var(--color-Gray-200)] pointer-events-none absolute right-2.5' />
                <select
                    defaultValue=""
                    className='w-full pr-8 bg-white rounded-[10px] shadow-[0_0_20px_var(--Secondary-Blue)] border-2 border-Light-Blue py-1.5 outline-none'
                >
                    <option value="" disabled>همه وضعیت ها</option>
                    <option value="" disabled className='bg-Secondary-Blue text-white '>همه داکتران</option>
                </select>
            </div>
        </div>
    )
}

export default AppoientmentBanner