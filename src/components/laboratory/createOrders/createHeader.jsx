import React from 'react'
import { FaFlask, FaHome } from "react-icons/fa";
import { IoIosArrowForward } from "react-icons/io";
import { FaArrowLeftLong } from "react-icons/fa6";


const CreateHeader = () => {
  return (
    <div>
      <div className='w-fit bg-Light-Blue rounded-full flex flex-wrap gap-5 font-Vazirmatn-Medium text-[12.5px] py-2 px-4 text-Dark-Navy'>
        <span className='flex items-center gap-1.5'><FaHome className='text-[18px] text-Secondary-Blue ' /> خانه</span>
        <span className='flex items-center gap-1.5'><IoIosArrowForward />لابراتوار</span>
        <span className='flex items-center gap-1.5'><IoIosArrowForward />ایجا سفارش</span>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 my-4 mx-auto font-Vazirmatn-Regular">
        <div className="flex items-center gap-2.5">
          <FaFlask className="text-Primary-Blue text-2xl" />
          <h2 className="text-xl font-Vazirmatn-ExtraBold text-Gray-800">
            ایجا سفارش لابراتوار
          </h2>
        </div>
        <button
          type="button"
          className="flex flex-wrap items-center gap-2 bg-Primary-Blue hover:bg-Secondary-Blue text-White font-Vazirmatn-Medium text-sm px-5 py-2.5 rounded-xl shadow-sm transition cursor-pointer"
        >
          <FaArrowLeftLong />
          
          بازگشت به لیست سفارش ها
        </button>
      </div>
    </div>
  )
}

export default CreateHeader