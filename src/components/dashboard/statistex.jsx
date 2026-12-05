import React from 'react'
import { AiFillThunderbolt } from "react-icons/ai";
import { FaUserPlus } from "react-icons/fa";
import { FaCalendarAlt } from "react-icons/fa";
import { IoFolderOutline } from "react-icons/io5";
import { FaCircleCheck } from "react-icons/fa6";
import { MdCancel } from "react-icons/md";
import { FaTooth } from "react-icons/fa";
import { FaUserFriends } from "react-icons/fa";

const Statistex = () => {
    const chartGradient = `conic-gradient(
    #257DF4 0% 34.2%,
    transparent 34.5% 35.2%,
    #10B978 35.2% 65.3%,
    transparent 65.5% 66.2%,
    #F89D28 66.2% 86.2%,
    transparent 86.5% 87.2%,
    #7352E7 87.2% 99.1%,
    transparent 99.3% 100%
  )`
    return (
        <div className='grid grid-cols-1 md:grid-cols-2 pr-2 pl-5 mt-3 mb-10'>
            <div className='bg-white border border-gray-300 rounded-lg'>
                <div className='w-full px-4 h-10 flex items-center gap-2.5 border-b-2 border-gray-300'>
                    <AiFillThunderbolt className='text-Info text-[20px]' />
                    <h3 className='font-Vazirmatn-Bold text-[15px] text-gray-900'>فعالیت های اخیر</h3>
                </div>
                <div className='w-full'>
                    <ul className='mt-3'>
                        <li className='px-3 flex gap-3 justify-between items-center'>
                            <div className='w-[15.5%] bg-InfoLight flex justify-center items-center h-10 text-Info text-[24px] rounded-full'>
                                <FaUserPlus />
                            </div>
                            <div className='w-[85%] flex justify-between pb-3 border-b-2 border-gray-300'>
                                <div>
                                    <p className='font-Vazirmatn-Bold text-gray-950 text-[12px]'>بیمار جدید ثبت شد</p>
                                    <p className='font-Vazirmatn-Medium pt-1 text-gray-600 text-[12px]'>احمد نورزی</p>
                                </div>
                                <div className='pl-2'>
                                    <span className='font-Vazirmatn-Regular text-gray-500 text-[13px]'>امروز, 08:45</span>
                                </div>
                            </div>
                        </li>
                        <li className='px-3 pt-3 flex gap-3 justify-between items-center'>
                            <div className='w-[15.5%] bg-InfoLight flex justify-center items-center h-10 text-Info text-[22px] rounded-full'>
                                <FaCalendarAlt />
                            </div>
                            <div className='w-[85%] flex justify-between pb-3 border-b-2 border-gray-300'>
                                <div>
                                    <p className='font-Vazirmatn-Bold text-gray-950 text-[12px]'>نوبت جدید ایجاد شده</p>
                                    <p className='font-Vazirmatn-Medium pt-1 text-gray-600 text-[12px] flex items-center'>مریم کریمی <span>-09:30</span></p>
                                </div>
                                <div className='pl-2'>
                                    <span className='font-Vazirmatn-Regular text-gray-500 text-[13px]'>امروز, 08:40</span>
                                </div>
                            </div>
                        </li>
                        <li className='px-3 pt-3 flex gap-3 justify-between items-center'>
                            <div className='w-[15.5%] bg-SuccessLight flex justify-center items-center h-10 text-Success text-[22px] rounded-full'>
                                <IoFolderOutline />
                            </div>
                            <div className='w-[85%] flex justify-between pb-3 border-b-2 border-gray-300'>
                                <div>
                                    <p className='font-Vazirmatn-Bold text-gray-950 text-[12px]'>پرداخت ثبت شده</p>
                                    <p className='font-Vazirmatn-Medium pt-1 text-gray-600 text-[12px] flex items-center'>1,200 $</p>
                                </div>
                                <div className='pl-2'>
                                    <span className='font-Vazirmatn-Regular text-gray-500 text-[13px]'>امروز, 08:20</span>
                                </div>
                            </div>
                        </li>
                        <li className='px-3 pt-3 flex gap-3 justify-between items-center'>
                            <div className='w-[15.5%] bg-SuccessLight flex justify-center items-center h-10 text-Success text-[22px] rounded-full'>
                                <FaCircleCheck />
                            </div>
                            <div className='w-[85%] flex justify-between pb-3 border-b-2 border-gray-300'>
                                <div>
                                    <p className='font-Vazirmatn-Bold text-gray-950 text-[12px]'>درمان تکمیل شد</p>
                                    <p className='font-Vazirmatn-Medium pt-1 text-gray-600 text-[12px] flex items-center'>علی محمدی</p>
                                </div>
                                <div className='pl-2'>
                                    <span className='font-Vazirmatn-Regular text-gray-500 text-[13px]'>امروز, 08:10</span>
                                </div>
                            </div>
                        </li>
                        <li className='px-3 pt-3 pb-2 flex gap-3 justify-between items-center'>
                            <div className='w-[15.5%] bg-DangerLight flex justify-center items-center h-10 text-Danger text-[22px] rounded-full'>
                                <MdCancel />
                            </div>
                            <div className='w-[85%] flex justify-between'>
                                <div>
                                    <p className='font-Vazirmatn-Bold text-gray-950 text-[12px]'>نوبت لغو شد</p>
                                    <p className='font-Vazirmatn-Medium pt-1 text-gray-600 text-[12px] flex items-center'>فاطمه حسینی</p>
                                </div>
                                <div className='pl-2'>
                                    <span className='font-Vazirmatn-Regular text-gray-500 text-[13px]'>امروز, 07:50</span>
                                </div>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
            <div className='gap-2.5 flex flex-wrap p-2'>
                <div className='flex flex-wrap bg-white rounded-xl p-2 border border-gray-200'>
                    <div className='w-full flex items-center gap-2 px-2'>
                        <FaTooth className='text-Info text-[22px]' />
                        <h2 className='font-Vazirmatn-Bold text-gray-900 text-[16px]'>خدمات پرطرفدار</h2>
                    </div>
                    <div className='mt-8'>
                        <ul className='pr-4'>
                            <li className='flex gap-6'>
                                <span className='font-Vazirmatn-Black text-[14px]'>35%</span>
                                <span className='font-Vazirmatn-Medium text-[13px] flex items-center gap-2'>پرکردن دندان <span className='w-2 h-2 rounded-full bg-Info'></span></span>
                            </li>
                            <li className='flex gap-6 mt-2'>
                                <span className='font-Vazirmatn-Black text-[14px]'>30%</span>
                                <span className='font-Vazirmatn-Medium text-[13px] flex items-center gap-2'>پاک کردن دندان <span className='w-2 h-2 rounded-full bg-Success'></span></span>
                            </li>
                            <li className='flex gap-6 mt-2'>
                                <span className='font-Vazirmatn-Black text-[14px]'>20%</span>
                                <span className='font-Vazirmatn-Medium text-[13px] flex items-center gap-2'>معاینات عمومی <span className='w-2 h-2 rounded-full bg-Warning'></span></span>
                            </li>
                            <li className='flex gap-6 mt-2'>
                                <span className='font-Vazirmatn-Black text-[14px]'>15%</span>
                                <span className='font-Vazirmatn-Medium text-[13px] flex items-center gap-2'>سایر خدمات <span className='w-2 h-2 rounded-full bg-Purple'></span></span>
                            </li>
                        </ul>
                    </div>
                    <div className='mr-10 mb-5'>
                        <div className="relative flex items-center justify-center w-36 h-36 rounded-full shadow-sm" style={{ background: chartGradient }}>
                            <div className="flex flex-col items-center justify-center w-24 h-24 bg-white rounded-full">
                                <span className="text-[18px] font-Vazirmatn-Black text-gray-900">35%</span>
                                <span className="text-[12px] font-Vazirmatn-Bold text-gray-900"> پر کردن دندان</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className='w-full flex flex-wrap bg-white rounded-xl p-2 border border-gray-200'>
                    <div className='w-full flex items-center gap-2 px-2'>
                        <FaUserFriends  className='text-Info text-[28px]' />
                        <h2 className='font-Vazirmatn-Bold text-gray-900 text-[16px]'>عملکرد داکترن</h2>
                    </div>
                    <div className='w-full flex justify-center items-center'>
                        <ul dir='ltr' className='w-[90%] pr-5 flex flex-wrap gap-8 border-l-2 border-gray-400'>
                            <li className='w-full border-t border-gray-200'></li>
                            <li className='w-full border-t border-gray-200'></li>
                            <li className='w-full border-b-2 border-gray-400'></li>
                        </ul>
                        <div className='w-[5%] mr-5 flex flex-wrap'>
                            <span className='w-full font-Vazirmatn-Medium text-[13px] text-gray-900'>100</span>
                            <span className='w-full font-Vazirmatn-Medium text-[13px] text-gray-900 pt-2'>50</span>
                            <span className='w-full font-Vazirmatn-Medium text-[13px] text-gray-900 pt-2'>0</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Statistex