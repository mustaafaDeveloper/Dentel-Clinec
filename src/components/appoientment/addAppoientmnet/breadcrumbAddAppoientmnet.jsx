import React from 'react'
import { IoIosArrowForward } from "react-icons/io";
import { FaHome } from "react-icons/fa";

const BreadcrumbAddAppoientmnet = () => {
    return (
        <div className='w-fit bg-Light-Blue rounded-full flex flex-wrap gap-5 font-Vazirmatn-Medium text-[12.5px] py-2 px-4 text-Dark-Navy'>
            <span className='flex items-center gap-1.5'><FaHome className='text-[18px] text-Secondary-Blue ' /> خانه</span>
            <span className='flex items-center gap-1.5'><IoIosArrowForward /> نوبت ها </span>
            <span className='flex items-center gap-1.5'><IoIosArrowForward /> ایجاد نوبت جدید </span>
        </div>
    )
}

export default BreadcrumbAddAppoientmnet