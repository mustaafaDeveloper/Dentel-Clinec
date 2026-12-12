import React from 'react'
import { FaTooth } from "react-icons/fa6";
import { FaAngleRight } from "react-icons/fa6";
import { FaCalendarDays } from "react-icons/fa6";
import { FaArrowLeft } from "react-icons/fa6";

const Topheader = () => {
  return (
    <div className='w-full px-6 pt-3 flex justify-between'>
        <div>
            <div className='flex'>
                <FaTooth className='text-[20px] text-Secondary-Blue'/>
                <div className='flex gap-1.5 pr-1 pl-3 mr-2 rounded-full bg-[#f0f5ff] items-center'>
                    <FaAngleRight className='text-[10px] text-Secondary-Blue'/>
                    <span className='text-[10px] text-DarkText font-Vazirmatn-Medium'>معاینات</span>
                </div>
                <div className='flex gap-1.5 pr-1 pl-3 rounded-full bg-[#f0f5ff] items-center'>
                    <FaAngleRight className='text-[10px] text-Secondary-Blue'/>
                    <span className='text-[10px] text-DarkText font-Vazirmatn-Medium'>ایجاد معاینات جدید</span>
                </div>
            </div>
            <div className='flex items-center gap-4 mt-2'>
                <FaCalendarDays  className='text-[18px] text-Secondary-Blue'/>
                <h2 className='font-Vazirmatn-Black text-DarkText text-[18px]'>ایجاد معاینات جدید</h2>
            </div>
        </div>
        <div>
            <button className='flex items-center font-Vazirmatn-Bold text-[13px] text-Info gap-4 bg-white border-2 border-gray-200 rounded-xl px-4 py-2'><FaArrowLeft className='text-[18px]'/> بازگشت به لیست</button>
        </div>
    </div>
  )
}

export default Topheader