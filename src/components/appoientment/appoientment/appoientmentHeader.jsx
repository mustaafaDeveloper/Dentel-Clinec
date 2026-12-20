import React from 'react'
import { FaCalendarAlt } from "react-icons/fa";
import { LuCalendarClock } from "react-icons/lu";
import { Link } from 'react-router-dom';

const AppoientmentHeader = () => {
    return (
        <div className='w-full flex flex-row justify-between py-4'>
            <div className='flex items-center gap-x-3'>
                <FaCalendarAlt className='text-3xl text-Secondary-Blue' />
                <div>
                    <h2 className='font-Vazirmatn-Black text-xl text-DarkText'>مدیریت نوبت ها</h2>
                    <p className='font-Vazirmatn-Medium text- text-[12px] text-SecondaryText'>مدیریت و برنامه ریزی نوبت های بیماران</p>
                </div>
            </div>
            <Link to={'/appoientment/create'} className='flex w-34 h-10 bg-Secondary-Blue text-white rounded-lg font-Vazirmatn-Regular justify-center items-center gap-x-1.5'>
                <LuCalendarClock />
                نوبت جدید
            </Link>
        </div>
    )
}

export default AppoientmentHeader