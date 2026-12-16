import React from 'react'
import { MdCalendarMonth } from "react-icons/md";
import { MdError } from "react-icons/md";
import appoientment from '../../../assets/img/appoientment.jpg'
import { PiStethoscopeBold } from "react-icons/pi";
import { IoIosArrowDown } from "react-icons/io";
import { FaUserFriends } from "react-icons/fa";
import { FaCalendarDays } from "react-icons/fa6";
import { FaRegClock } from "react-icons/fa";
import { FaTooth } from "react-icons/fa6";
import { LuFileText } from "react-icons/lu";
import { MdTextsms } from "react-icons/md";
import { FaRegCheckCircle } from "react-icons/fa";

const CreateAppointmentForm = () => {
    return (
        <div className='my-4'>
            <div className='flex flex-wrap items-center justify-between'>
                <h3 className='flex items-center gap-2 text-Dark-Navy text-[21px] font-Vazirmatn-Black'>
                    <MdCalendarMonth className='text-Secondary-Blue text-4xl ' />
                    ایجاد نوبت جدید
                </h3>
                <div className='flex items-center bg-Secondary-Blue rounded-[10px] font-Vazirmatn-Regular text-white py-1.5 px-3.5 gap-2'>
                    <MdError className='text-[21px]' />
                    <span className='text-[16px]'>ثبت نوبت جدید بیمار</span>
                </div>
            </div>
            <form action="" className='w-full my-3 rounded-[10px] border-2 border-Light-Blue p-3 shadow-[0_0_20px_var(--color-Gray-200)]'>
                <div className='w-full flex flex-wrap flex-col md:flex-row'>

                    <div className='w-fit md:w-[24%] bg-InfoLight rounded-[10px] p-4 mx-auto md:mx-0 '>
                        <img src={appoientment} alt="" className='w-full h-72 object-cover' />
                    </div>

                    <div className='w-full md:w-[76%] gap-2 sm:gap-0 md:pr-4 flex flex-wrap justify-evenly md:justify-between py-4 md:py-0'>

                        <div className='w-full sm:w-[49%] text-[15px] relative shadow-[0_0_20px_var(--color-Gray-200)] rounded-[10px] h-fit overflow-hidden'>
                            <label className='flex items-center px-4 gap-2 py-2 text-Dark-Navy font-Vazirmatn-Bold bg-InfoLight text-[16px]' htmlFor="">
                                <PiStethoscopeBold className='text-[22px] text-Primary-Blue' /> داکتر</label>
                            <select className='w-[93%] border-2 appearance-none border-Light-Blue rounded-[10px] mx-3 my-2 py-1.5 font-Vazirmatn-Medium px-5 text-gray-600' name="" id="">
                                <option value=""> انتخاب داکتر...</option>
                            </select>
                            <IoIosArrowDown className='absolute bottom-5 left-8' />
                        </div>
                        <div className='w-full sm:w-[49%] text-[15px] relative shadow-[0_0_20px_var(--color-Gray-200)] rounded-[10px] h-fit overflow-hidden'>
                            <label className='flex items-center px-4 gap-2 py-2 text-Dark-Navy font-Vazirmatn-Bold bg-InfoLight text-[16px]' htmlFor="">
                                <FaUserFriends className='text-[22px] text-Primary-Blue' /> بیمار</label>
                            <select className='w-[93%] border-2 appearance-none border-Light-Blue rounded-[10px] mx-3 my-2 py-1.5 font-Vazirmatn-Medium px-5 text-gray-600' name="" id="">
                                <option value=""> انتخاب بیمار...</option>
                            </select>
                            <IoIosArrowDown className='absolute bottom-5 left-8' />
                        </div>
                        <div className='w-full sm:w-[32%] text-[15px] sm:my-4 relative shadow-[0_0_20px_var(--color-Gray-200)] rounded-[10px] h-fit overflow-hidden'>
                            <label className='flex items-center px-4 gap-2 py-2 text-Dark-Navy font-Vazirmatn-Bold bg-InfoLight text-[16px]' htmlFor="">
                                <FaCalendarDays className='text-[18px] text-Primary-Blue' /> تاریخ نوبت</label>
                            <input className='w-[93%] border-2 appearance-none border-Light-Blue rounded-[10px] mx-3 my-2 py-1.5 font-Vazirmatn-Medium px-5 text-gray-600' type="date" />
                        </div>
                        <div className='w-full sm:w-[32%] text-[15px] sm:my-4 relative shadow-[0_0_20px_var(--color-Gray-200)] rounded-[10px] h-fit overflow-hidden'>
                            <label className='flex items-center px-4 gap-2 py-2 text-Dark-Navy font-Vazirmatn-Bold bg-InfoLight text-[16px]' htmlFor="">
                                <FaRegClock className='text-[18px] text-Primary-Blue' /> زمان شروع</label>
                            <select className='w-[93%] border-2 appearance-none border-Light-Blue rounded-[10px] mx-3 my-2 py-1.5 font-Vazirmatn-Medium px-5 text-gray-600' name="" id="">
                                <option value="">--:--</option>
                            </select>
                            <IoIosArrowDown className='absolute bottom-5 left-8' />
                        </div>
                        <div className='w-full sm:w-[32%] text-[15px] sm:my-4 relative shadow-[0_0_20px_var(--color-Gray-200)] rounded-[10px] h-fit overflow-hidden'>
                            <label className='flex items-center px-4 gap-2 py-2 text-Dark-Navy font-Vazirmatn-Bold bg-InfoLight text-[16px]' htmlFor="">
                                <FaRegClock className='text-[18px] text-Primary-Blue' /> زمان پایان</label>
                            <select className='w-[93%] border-2 appearance-none border-Light-Blue rounded-[10px] mx-3 my-2 py-1.5 font-Vazirmatn-Medium px-5 text-gray-600' name="" id="">
                                <option value="">--:--</option>
                            </select>
                            <IoIosArrowDown className='absolute bottom-5 left-8' />
                        </div>
                        <div className='w-full sm:w-[40%] text-[15px] relative shadow-[0_0_20px_var(--color-Gray-200)] rounded-[10px] h-fit overflow-hidden'>
                            <label className='flex items-center px-4 gap-2 py-2 text-Dark-Navy font-Vazirmatn-Bold bg-InfoLight text-[16px]' htmlFor="">
                                <FaTooth className='text-[20px] text-Primary-Blue' /> نوع خدمات</label>
                            <select className='w-[93%] border-2 appearance-none border-Light-Blue rounded-[10px] mx-3 my-2 py-1.5 font-Vazirmatn-Medium px-5 text-gray-600' name="" id="">
                                <option value=""> انتخاب نوع خدمات...</option>
                            </select>
                            <IoIosArrowDown className='absolute bottom-5 left-8' />
                        </div>
                        <div className='w-full sm:w-[58%] text-[15px] relative shadow-[0_0_20px_var(--color-Gray-200)] rounded-[10px] h-fit overflow-hidden'>
                            <label className='flex items-center px-4 gap-2 py-2 text-Dark-Navy font-Vazirmatn-Bold bg-InfoLight text-[16px]' htmlFor="">
                                <LuFileText className='text-[20px] text-Primary-Blue' /> توضیحات</label>
                            <textarea className='w-[93%] h-10 border-2 appearance-none border-Light-Blue rounded-[10px] mx-3 my-2 py-1.5 font-Vazirmatn-Medium px-5  placeholder:text-gray-600' placeholder=' توضیحات تکمیلی (اختیاری) ...' name="" id=""></textarea>
                            <IoIosArrowDown className='absolute bottom-5 left-8' />
                        </div>

                    </div>

                    <div className='w-full flex flex-wrap gap-2 sm:gap-0 justify-evenly md:justify-between md:mt-4 '>

                        <div className='w-full sm:w-[50%] md:w-[40%] relative shadow-[0_0_20px_var(--color-Gray-200)] rounded-[10px] h-fit overflow-hidden'>
                            <label className='flex items-center px-4 gap-2 py-2 text-Dark-Navy font-Vazirmatn-Bold bg-InfoLight text-[16px]' htmlFor="">
                                <LuFileText className='text-[20px] text-Primary-Blue' /> ملاحظات اضافی (اختیاری)</label>
                            <textarea className='w-[93%] h-10 text-[15px] border-2 appearance-none border-Light-Blue rounded-[10px] mx-3 my-2 py-1.5 font-Vazirmatn-Medium px-5 placeholder:text-gray-600' name="" id=""
                                placeholder=' هر گونه نکته اضافی ...'
                            >
                            </textarea>
                            <IoIosArrowDown className='absolute bottom-5 left-8' />
                        </div>
                        <div className='w-full sm:w-[50%] md:w-[32%] relative shadow-[0_0_20px_var(--color-Gray-200)] rounded-[10px] h-fit overflow-hidden'>
                            <label className='flex items-center px-4 gap-2 py-2 text-Dark-Navy font-Vazirmatn-Bold bg-InfoLight text-[16px]' htmlFor="">
                                <MdTextsms className='text-[20px] text-Primary-Blue' /> دلیل مراجعه</label>
                            <textarea className='w-[93%] h-10 text-[15px] border-2 appearance-none border-Light-Blue rounded-[10px] mx-3 my-2 py-1.5 font-Vazirmatn-Medium px-5 placeholder:text-gray-600' name="" id=""
                                placeholder=' دلیل مراجعه بیمار ...'
                            >
                            </textarea>
                            <IoIosArrowDown className='absolute bottom-5 left-8' />
                        </div>
                        <div className='w-full md:w-[25%] relative shadow-[0_0_20px_var(--color-Gray-200)] rounded-[10px] h-fit overflow-hidden'>
                            <label className='flex items-center px-4 gap-2 py-2 text-Dark-Navy font-Vazirmatn-Bold bg-InfoLight text-[16px]' htmlFor="">
                                <FaRegCheckCircle className='text-[20px] text-Primary-Blue' /> وضعیت نوبت</label>
                            <select className='w-[93%] text-[15px] border-2 appearance-none border-Light-Blue rounded-[10px] mx-3 my-2 py-1.5 font-Vazirmatn-Medium px-5 text-gray-600' name="" id="">
                                <option value=""> ثبت شده </option>
                            </select>
                            <IoIosArrowDown className='absolute bottom-5 left-8' />
                        </div>

                    </div>

                </div>
            </form>
        </div>
    )
}

export default CreateAppointmentForm