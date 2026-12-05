import React from 'react'
import { IoArrowUpOutline } from "react-icons/io5";
import { FaUsers } from "react-icons/fa";
import { FaCalendarPlus } from "react-icons/fa";
import { FaCalendarCheck } from "react-icons/fa6";
import { FaCalendarTimes } from "react-icons/fa";
import { FaArrowDown } from "react-icons/fa6";
import { FaCoins } from "react-icons/fa";
import { FaUserDoctor } from "react-icons/fa6";

const Dashboardstats = () => {
    return (
        <section className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 justify-between py-3 px-5'>
            <div className='flex gap-4 px-3 pt-3 pb-2 rounded-xl bg-WarningLight'>
                <div>
                    <strong className='font-Vazirmatn-Black text-[22px]'>1,248</strong>
                    <p className='font-Vazirmatn-SemiBold mb-3 mt-1 text-[12px] text-gray-600'>تعداد کل بیماران</p>
                    <span className='flex items-center text-Success font-Vazirmatn-Bold text-[14px]'>12+<IoArrowUpOutline /></span>
                </div>
                <FaUsers className='text-[34px] text-Warning mt-2' />
            </div>
            <div className='px-3 pt-3 pb-2 rounded-xl flex gap-4 bg-SuccessLight'>
                <div>
                    <strong className='font-Vazirmatn-Black text-[22px]'>25</strong>
                    <p className='font-Vazirmatn-SemiBold mb-3 mt-1 text-[12px] text-gray-600'>نوبت های امروز</p>
                    <span className='flex items-center text-Success font-Vazirmatn-Bold text-[14px]'>5+<IoArrowUpOutline /></span>
                </div>
                <FaCalendarPlus className='text-[30px] text-Success mt-2' />
            </div>
            <div className='px-3 pt-3 pb-2 flex rounded-xl bg-InfoLight'>
                <div>
                    <strong className='font-Vazirmatn-Black text-[22px]'>18</strong>
                    <p className='font-Vazirmatn-SemiBold mb-3 mt-1 text-[12px] text-gray-600'>نوبت های تکمیل شده</p>
                    <span className='flex items-center text-Success font-Vazirmatn-Bold text-[14px]'>2+<IoArrowUpOutline /></span>
                </div>
                <FaCalendarCheck className='text-[34px] text-Info mt-2' />
            </div>
            <div className='px-3 pt-3 pb-2 flex gap-2 rounded-xl bg-DangerLight'>
                <div>
                    <strong className='font-Vazirmatn-Black text-[22px]'>2</strong>
                    <p className='font-Vazirmatn-SemiBold mb-3 mt-1 text-[12px] text-gray-600'>نوبت های لغو شده</p>
                    <span className='flex items-center text-Success font-Vazirmatn-Bold text-[14px]'>2-<FaArrowDown  /></span>
                </div>
                <FaCalendarTimes className='text-[34px] text-Danger mt-2' />
            </div>
            <div className='px-3 pt-3 pb-2 flex gap-4 rounded-xl bg-SuccessLight'>
                <div>
                    <strong className='font-Vazirmatn-Black text-[22px]'>$12500</strong>
                    <p className='font-Vazirmatn-SemiBold mb-3 mt-1 text-[12px] text-gray-600'>درآمد روز</p>
                    <span className='flex items-center text-Success font-Vazirmatn-Bold text-[14px]'>12%+<IoArrowUpOutline  /></span>
                </div>
                <FaCoins className='text-[34px] text-Success mt-2' />
            </div>
            <div className='px-3 pt-3 pb-2 flex rounded-xl bg-InfoLight'>
                <div>
                    <strong className='font-Vazirmatn-Black text-[22px]'>18</strong>
                    <p className='font-Vazirmatn-SemiBold mb-3 mt-1 text-[12px] text-gray-600'>نوبت تکمیل شده</p>
                    <span className='flex items-center text-Success font-Vazirmatn-Bold text-[14px]'>2+<IoArrowUpOutline /></span>
                </div>
                <FaUserDoctor className='text-[34px] text-Info mt-2' />
            </div>
        </section>
    )
}

export default Dashboardstats