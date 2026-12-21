import React from 'react'
import { FaCalendarAlt, FaStar, FaTooth, FaUser } from 'react-icons/fa'
import { FaUserDoctor } from 'react-icons/fa6'

const Realinfo = () => {
    return (
        <div className='w-full p-2 mt-4 rounded-xl bg-white border border-InfoLight'>
            <div className='w-full flex items-center px-2 gap-3'>
                <FaTooth className='text-[18px] text-Primary-Blue' />
                <h3 className='font-Vazirmatn-Bold text-[15px]'>اطلاعات اصلی</h3>
            </div>
            <div className='w-full'>
                <div className='w-full flex flex-col md:flex-row md:flex-wrap lg:flex-nowrap gap-3 lg:gap-0 p-2 rounded-xl bg-white'>
                    <div className='w-full md:w-[48%] lg:w-[25%] flex items-center flex-wrap border-l border-gray-100 px-2'>
                        <div className='w-full border-t border-gray-100'>
                            <label className='mr-2 font-Vazirmatn-Bold text-[13px] text-gray-900' htmlFor="patient-select"> بیمار <span className='text-Danger'>*</span></label>
                            <div className='w-full flex items-center mt-1 pr-2 border-2 border-gray-100 rounded-lg'>
                                <FaUser className='text-Primary-Blue'/>
                                <select name="patient" id="patient-select" className='w-[95%] font-Vazirmatn-Bold text-[14px] text-gray-900 pr-3 py-2 outline-none'>
                                    <option value="ahmad">احمد محمدی</option>
                                    <option value="mostafa">مصطفی</option>
                                    <option value="marwa">مروه</option>
                                    <option value="marjan">مرجان</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    <div className='w-full md:w-[48%] lg:w-[25%] flex items-center flex-wrap border-l border-gray-100 px-2'>
                        <div className='w-full border-t border-gray-100'>
                            <label className='mr-2 font-Vazirmatn-Bold text-[13px] text-gray-900' htmlFor="patient-select"> داکتر <span className='text-Danger'>*</span></label>
                            <div className='w-full flex items-center mt-1 pr-2 border-2 border-gray-100 rounded-lg'>
                                <FaUserDoctor className='text-Primary-Blue text-[18px]'/>
                                <select name="patient" id="patient-select" className='w-[95%] font-Vazirmatn-Bold text-[14px] text-gray-900 pr-3 py-2 outline-none'>
                                    <option value="ahmad">داکتر احمد محمدی</option>
                                    <option value="mostafa">مصطفی</option>
                                    <option value="marwa">مروه</option>
                                    <option value="marjan">مرجان</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    <div className='w-full md:w-[48%] lg:w-[25%] flex items-center flex-wrap border-l border-gray-100 px-2'>
                        <div className='w-full border-t border-gray-100'>
                            <label className='mr-2 font-Vazirmatn-Bold text-[13px] text-gray-900' htmlFor="patient-select"> معاینات مرتبط <span className='text-Danger'>*</span></label>
                            <div className='w-full flex items-center mt-1 pr-2 border-2 border-gray-100 rounded-lg'>
                                <FaStar className='text-InfoLight'/>
                                <select name="patient" id="patient-select" className='w-[95%] font-Vazirmatn-Bold text-[14px] text-gray-900 pr-3 py-2 outline-none'>
                                    <option value="ahmad">معاینه EX-00125</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    <div className='w-full md:w-[48%] lg:w-[25%] flex items-center flex-wrap border-l border-gray-100 px-2'>
                        <div className='w-full border-t border-gray-100'>
                            <label className='mr-2 font-Vazirmatn-Bold text-[13px] text-gray-900' htmlFor="patient-select"> تاریخ نسخه<span className='text-Danger'>*</span></label>
                            <div className='w-full flex items-center mt-1 pr-2 border-2 border-gray-100 rounded-lg'>
                                <FaCalendarAlt className='text-Primary-Blue'/>
                                <select name="patient" id="patient-select" className='w-[95%] font-Vazirmatn-Bold text-[14px] text-gray-900 pr-3 py-2 outline-none'>
                                    <option value="ahmad">1404/08/20</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Realinfo