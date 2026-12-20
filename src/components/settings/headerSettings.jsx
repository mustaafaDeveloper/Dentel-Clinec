import React from 'react'
import { FaHome } from "react-icons/fa";
import { IoIosArrowForward } from "react-icons/io";
import { IoMdSettings } from "react-icons/io";

const HeaderSettings = () => {
    return (
        <div>
            <div className='w-fit bg-Light-Blue rounded-full flex flex-wrap gap-5 font-Vazirmatn-Medium text-[12.5px] py-2 px-4 text-Dark-Navy'>
                <span className='flex items-center gap-1.5'><FaHome className='text-[18px] text-Secondary-Blue ' /> خانه</span>
                <span className='flex items-center gap-1.5'><IoIosArrowForward />تنظیمات سیستم</span>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 my-4 mx-auto font-Vazirmatn-Regular">
                <div className="flex items-center gap-2.5">
                    <IoMdSettings className='text-Secondary-Blue text-[30px] ' />
                    <h2 className="text-xl font-Vazirmatn-ExtraBold text-Gray-800">
                        تنظیمات سیستم
                    </h2>
                </div>
            </div>
        </div>
    )
}

export default HeaderSettings