import React from 'react'
import { FaSyncAlt } from "react-icons/fa";
import { FaRegCalendarAlt } from "react-icons/fa";
import { FaArrowLeft } from "react-icons/fa6";

const FormActionsApooientmnet = () => {
  return (
    <div className='flex flex-wrap justify-center md:justify-end items-center gap-2'>

      <button className='w-46 justify-center py-2 gap-4 flex items-center border-2 border-Light-Blue shadow-[0_0_20px_var(--color-Gray-200)] font-Vazirmatn-Medium rounded-[10px] text-white bg-Secondary-Blue'>
        <FaRegCalendarAlt className='text-[20px]' />
        ثبت نوبت
        <FaArrowLeft />
      </button>

      <button className='w-42 justify-center py-2 gap-4 flex items-center border-2 border-Light-Blue shadow-[0_0_20px_var(--color-Gray-200)] font-Vazirmatn-Medium rounded-[10px] text-gray-600 bg-white'>
        <FaSyncAlt className='text-[18px]' />
        باز نشانی فرم
      </button>

    </div>
  )
}

export default FormActionsApooientmnet