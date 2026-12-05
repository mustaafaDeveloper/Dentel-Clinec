import React from 'react'
import { FaCalendarDays } from "react-icons/fa6";
import { LuClock3 } from "react-icons/lu";
import { FaListUl } from "react-icons/fa6";

const AppoientmentView = () => {
    return (
        <div className='flex gap-1 justify-center sm:justify-normal'>
            <button className='flex gap-1 justify-center items-center text-white bg-Secondary-Blue px-3 py-1.5 font-Vazirmatn-Medium md:text-[13px] text-[12px] rounded-[10px] shadow-[0px_0px_10px_var(--color-Light-Blue)]'>
                <FaCalendarDays className='text-[16px]' />
                <span>نمای تقویمی</span>
            </button>
            <button className='flex gap-1 justify-center items-center text-SecondaryText bg-Gray-100 border-2  border-Light-Blue px-3 py-1.5 shadow-[0px_0px_10px_var(--color-Light-Blue)] font-Vazirmatn-Medium md:text-[13px] text-[12px] rounded-[10px]'>
                <LuClock3 className='text-[16px]' />
                <span>نمای روزانه</span>
            </button>
            <button className='flex gap-1 justify-center items-center text-SecondaryText bg-gray-50 border-2 border-Light-Blue px-3 py-1.5 shadow-[0px_0px_10px_var(--color-Light-Blue)] font-Vazirmatn-Medium md:text-[13px] text-[12px] rounded-[10px]'>
                <FaListUl className='text-[16px]' />
                <span>نمای تقویمی</span>
            </button>
        </div>
    )
}

export default AppoientmentView