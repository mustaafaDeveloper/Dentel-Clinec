import React from 'react'
import { FaAngleRight } from "react-icons/fa6";
import { FaCalendarDays } from "react-icons/fa6";
import { FaPlus } from "react-icons/fa6";
import { FaTooth } from "react-icons/fa6";

const Topheader = () => {
  return (
    <div className='w-full flex justify-between'>
        <div>
            <div className='flex'>
                <div className='flex gap-1.5 pr-1 pl-3 rounded-full items-center'>
                    <FaAngleRight className='text-[8px] text-gray-400'/>
                    <span className='text-[8px] text-Primary-Blue font-Vazirmatn-Medium'>خانه</span>
                </div>
                <div className='flex gap-1.5 pr-1 pl-3 rounded-full items-center'>
                    <FaAngleRight className='text-[10px] text-gray-400'/>
                    <span className='text-[8px] text-Primary-Blue font-Vazirmatn-Medium'>مدریت خدمات کلنیک</span>
                </div>
            </div>
            <div className='flex items-center gap-3 mt-1'>
                <FaTooth className='text-[24px] text-Secondary-Blue'/>
                <h2 className='font-Vazirmatn-Black text-DarkText text-[17px]'>مدریت خدمات کلنیک</h2>
            </div>
        </div>
        <div>
            <button className='flex items-center font-Vazirmatn-Regular text-[12px] text-white bg-Primary-Blue gap-2 rounded-lg px-5 py-2.5'><FaPlus className='text-[15px]'/> افزودن خدمات جدید</button>
        </div>
    </div>
  )
}

export default Topheader