import React, { useState } from 'react';
import { IoIosArrowForward, IoIosArrowDown } from "react-icons/io";
import { FaHome, FaSave, FaPlus, FaTrashAlt, FaPen, FaCheckCircle, FaMinusCircle, FaRegCalendarAlt, FaRegClock, FaPlaneDeparture } from "react-icons/fa";
import { MdOutlineCalendarMonth, MdBarChart } from "react-icons/md";
import { HiOutlineBuildingOffice2 } from "react-icons/hi2";

import textPhoto from '../../../assets/imges/doctores/testPhoto.jpg';

function All() {
    // ۱. ذخیره لیست روزهای هفته در State
    const [workingDays, setWorkingDays] = useState([
        { id: 'sat', name: 'شنبه', active: true },
        { id: 'sun', name: 'یکشنبه', active: true },
        { id: 'mon', name: 'دوشنبه', active: true },
        { id: 'tue', name: 'سه شنبه', active: true },
        { id: 'wed', name: 'چهارشنبه', active: true },
        { id: 'thu', name: 'پنجشنبه', active: false },
        { id: 'fri', name: 'جمعه', active: false },
    ]);

    // ۲. تابع ساده برای فعال یا غیرفعال کردن روز هنگام کلیک
    function handleDayClick(clickedId) {
        const updatedDays = workingDays.map(function (day) {
            if (day.id === clickedId) {
                return {
                    id: day.id,
                    name: day.name,
                    active: !day.active
                };
            } else {
                return day;
            }
        });

        setWorkingDays(updatedDays);
    }

    // ۳. داده‌های جدول‌ها
    const clinicHolidays = [
        { id: 1, date: '1404/08/20', desc: 'عید ملی' },
        { id: 2, date: '1404/09/01', desc: 'تعطیلات پاییزی' },
    ];

    const doctorLeaves = [
        { id: 1, start: '1404/08/15', end: '1404/08/16', desc: 'رخصتی شخصی' },
        { id: 2, start: '1404/08/25', end: '1404/08/25', desc: 'مراجعه به کنفرانس' },
    ];

    const timeSlots = ['08:00 – 08:30', '08:30 – 09:00', '09:00 – 09:30', '09:30 – 10:00'];
    const weekColumns = ['شنبه', 'یکشنبه', 'دوشنبه', 'سه شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه'];

    return (
        <div dir="rtl" className='w-full min-h-screen bg-Background p-6 font-Vazirmatn-Regular text-Dark-Navy'>

            {/* هدر بالایی */}
            <div className='flex flex-wrap items-center justify-between gap-4 mb-6'>
                <div className='w-fit bg-Light-Blue rounded-full flex flex-wrap items-center gap-3 font-Vazirmatn-Medium text-[12.5px] py-2 px-4 text-Dark-Navy'>
                    <span className='flex items-center gap-1.5 cursor-pointer'><FaHome className='text-[18px] text-Secondary-Blue' /> خانه</span>
                    <span className='flex items-center gap-1.5 cursor-pointer'><IoIosArrowForward className='rotate-180 text-gray-400' /> داکتران</span>
                    <span className='flex items-center gap-1.5 text-Secondary-Blue font-bold'><IoIosArrowForward className='rotate-180 text-gray-400' /> برنامه کاری</span>
                </div>

                <button className='bg-[#0066FF] hover:bg-blue-700 text-white font-Vazirmatn-Medium text-[14px] px-5 py-2.5 rounded-xl flex items-center gap-2 shadow-sm transition-all cursor-pointer'>
                    <FaSave className='text-[16px]' />
                    <span>ذخیره تنظیمات</span>
                </button>
            </div>

            {/* عنوان صفحه */}
            <div className='flex items-center gap-2.5 mb-6'>
                <div className='w-9 h-9 rounded-xl bg-blue-100 text-[#0066FF] flex items-center justify-center text-[20px]'>
                    <MdOutlineCalendarMonth />
                </div>
                <h1 className='text-[20px] font-Vazirmatn-Bold text-Dark-Navy'>تنظیم برنامه کاری داکتران</h1>
            </div>

            {/* ردیف اول کارت‌ها */}
            <div className='grid grid-cols-1 lg:grid-cols-12 gap-5 mb-6'>

                {/* کارت پروفایل داکتر */}
                <div className='lg:col-span-4 bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center gap-4'>
                    <img
                        src={textPhoto}
                        alt="textPhoto"
                        className='w-24 h-28 rounded-xl object-cover bg-gray-100 shrink-0'
                    />
                    <div className='flex flex-col items-start gap-1.5'>
                        <h2 className='text-[17px] font-Vazirmatn-Bold text-Dark-Navy'>دکتر احمد محمدی</h2>
                        <p className='text-[13px] text-gray-500'>متخصص دندان‌پزشکی عمومی</p>
                        <span className='mt-1 inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-600 text-[12px] font-Vazirmatn-Medium px-3 py-1 rounded-full'>
                            <span className='w-2 h-2 rounded-full bg-emerald-500'></span>
                            فعال
                        </span>
                    </div>
                </div>

                {/* کارت اطلاعات برنامه کاری */}
                <div className='lg:col-span-4 bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col justify-between'>
                    <div className='flex items-center gap-2 text-[15px] font-Vazirmatn-Bold text-Dark-Navy mb-4'>
                        <FaRegCalendarAlt className='text-[#0066FF] text-[18px]' />
                        <span>اطلاعات برنامه کاری</span>
                    </div>

                    <div className='grid grid-cols-2 gap-4'>
                        <div>
                            <label className='flex items-center gap-1.5 text-[12.5px] text-gray-600 mb-2'>
                                <FaRegClock className='text-gray-400' />
                                <span>ساعت شروع کاری</span>
                            </label>
                            <div className='relative'>
                                <select defaultValue="08:00 AM" className='w-full appearance-none bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-[13px] font-Vazirmatn-Medium text-Dark-Navy focus:outline-none focus:border-[#0066FF]'>
                                    <option>08:00 AM</option>
                                    <option>09:00 AM</option>
                                    <option>10:00 AM</option>
                                </select>
                                <IoIosArrowDown className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none' />
                            </div>
                        </div>

                        <div>
                            <label className='flex items-center gap-1.5 text-[12.5px] text-gray-600 mb-2'>
                                <FaRegClock className='text-gray-400' />
                                <span>ساعت پایان کاری</span>
                            </label>
                            <div className='relative'>
                                <select defaultValue="05:00 PM" className='w-full appearance-none bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-[13px] font-Vazirmatn-Medium text-Dark-Navy focus:outline-none focus:border-[#0066FF]'>
                                    <option>04:00 PM</option>
                                    <option>05:00 PM</option>
                                    <option>06:00 PM</option>
                                </select>
                                <IoIosArrowDown className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none' />
                            </div>
                        </div>
                    </div>
                </div>

                {/* کارت روزهای کاری هفته */}
                <div className='lg:col-span-4 bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col justify-between'>
                    <div className='flex items-center gap-2 text-[15px] font-Vazirmatn-Bold text-Dark-Navy mb-4'>
                        <FaRegCalendarAlt className='text-[#0066FF] text-[18px]' />
                        <span>روزهای کاری هفته</span>
                    </div>

                    <div className='flex flex-wrap gap-2'>
                        {workingDays.map(function (day) {
                            let buttonStyle = 'bg-gray-50 border-gray-100 text-gray-400';
                            let circleStyle = 'bg-gray-200 text-transparent';

                            if (day.active === true) {
                                buttonStyle = 'bg-blue-50/70 border-blue-200 text-Dark-Navy';
                                circleStyle = 'bg-[#0066FF] text-white';
                            }

                            return (
                                <button
                                    key={day.id}
                                    onClick={function () { handleDayClick(day.id); }}
                                    className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-[12.5px] font-Vazirmatn-Medium transition-all cursor-pointer border ${buttonStyle}`}
                                >
                                    <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] ${circleStyle}`}>
                                        ✓
                                    </span>
                                    <span>{day.name}</span>
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>
            {/* ردیف دوم کارت‌ها */}
            <div className='grid grid-cols-1 lg:grid-cols-12 gap-5 mb-6'>

                {/* کارت ظرفیت خالی نوبت‌ها */}
                <div className='lg:col-span-3 bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col justify-between'>
                    <div className='flex items-center gap-2 text-[15px] font-Vazirmatn-Bold text-Dark-Navy mb-4'>
                        <MdBarChart className='text-[#0066FF] text-[20px]' />
                        <span>ظرفیت خالی نوبت‌ها</span>
                    </div>

                    <div className='flex items-center justify-around my-auto'>
                        <div className='w-28 h-28 flex items-center justify-center'>
                            <div className='relative w-28 h-28 bg-blue-500 rounded-full flex justify-center items-center'>
                                <span className='block absolute w-25 h-25 rounded-full bg-blue-50'></span>
                                <div className='absolute flex flex-col items-center'>
                                    <span className='text-[18px] font-Vazirmatn-Bold text-Dark-Navy'>75%</span>
                                    <span className='text-[10px] text-gray-400'>ظرفیت باقی‌مانده</span>
                                </div>
                            </div>
                        </div>

                        <div className='flex flex-col gap-3 text-[12.5px]'>
                            <div className='flex items-center gap-2'>
                                <span className='w-2.5 h-2.5 rounded-full bg-[#0066FF]'></span>
                                <span className='text-gray-600'>مشغول</span>
                                <span className='font-Vazirmatn-Bold mr-1'>75%</span>
                            </div>
                            <div className='flex items-center gap-2'>
                                <span className='w-2.5 h-2.5 rounded-full bg-gray-200'></span>
                                <span className='text-gray-600'>خالی</span>
                                <span className='font-Vazirmatn-Bold mr-1'>25%</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* کارت تعطیلات کلینیک */}
                <div className='lg:col-span-4 bg-white rounded-2xl p-5 shadow-sm border border-gray-100'>
                    <div className='flex items-center justify-between mb-4'>
                        <div className='flex items-center gap-2 text-[15px] font-Vazirmatn-Bold text-Dark-Navy'>
                            <HiOutlineBuildingOffice2 className='text-[#0066FF] text-[20px]' />
                            <span>تعطیلات کلینیک</span>
                        </div>
                        <button className='bg-[#0066FF] hover:bg-blue-700 text-white text-[12px] font-Vazirmatn-Medium px-3 py-1.5 rounded-lg flex items-center gap-1.5 cursor-pointer transition-all'>
                            <FaPlus className='text-[11px]' />
                            <span>افزودن تعطیلات</span>
                        </button>
                    </div>

                    <div className='overflow-x-auto'>
                        <table className='w-full text-center text-[12.5px]'>
                            <thead>
                                <tr className='bg-blue-50/70 text-Dark-Navy font-Vazirmatn-Medium'>
                                    <th className='py-2.5 px-2 rounded-r-lg'>تاریخ</th>
                                    <th className='py-2.5 px-2'>توضیحات</th>
                                    <th className='py-2.5 px-2 rounded-l-lg'>عملیات</th>
                                </tr>
                            </thead>
                            <tbody className='divide-y divide-gray-100'>
                                {clinicHolidays.map(function (item) {
                                    return (
                                        <tr key={item.id} className='hover:bg-gray-50/50'>
                                            <td className='py-3 px-2 font-Vazirmatn-Medium'>{item.date}</td>
                                            <td className='py-3 px-2 text-gray-600'>{item.desc}</td>
                                            <td className='py-3 px-2'>
                                                <div className='flex items-center justify-center gap-2'>
                                                    <button className='w-7 h-7 rounded-full bg-blue-50 text-[#0066FF] hover:bg-blue-100 flex items-center justify-center cursor-pointer'>
                                                        <FaPen className='text-[11px]' />
                                                    </button>
                                                    <button className='w-7 h-7 rounded-full bg-red-50 text-red-500 hover:bg-red-100 flex items-center justify-center cursor-pointer'>
                                                        <FaTrashAlt className='text-[11px]' />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* کارت رخصتی داکتر */}
                <div className='lg:col-span-5 bg-white rounded-2xl p-5 shadow-sm border border-gray-100'>
                    <div className='flex items-center justify-between mb-4'>
                        <div className='flex items-center gap-2 text-[15px] font-Vazirmatn-Bold text-Dark-Navy'>
                            <FaPlaneDeparture className='text-[#0066FF] text-[18px]' />
                            <span>رخصتی داکتر</span>
                        </div>
                        <button className='bg-[#0066FF] hover:bg-blue-700 text-white text-[12px] font-Vazirmatn-Medium px-3 py-1.5 rounded-lg flex items-center gap-1.5 cursor-pointer transition-all'>
                            <FaPlus className='text-[11px]' />
                            <span>افزودن رخصتی</span>
                        </button>
                    </div>

                    <div className='overflow-x-auto'>
                        <table className='w-full text-center text-[12.5px]'>
                            <thead>
                                <tr className='bg-blue-50/70 text-Dark-Navy font-Vazirmatn-Medium'>
                                    <th className='py-2.5 px-2 rounded-r-lg'>تاریخ شروع</th>
                                    <th className='py-2.5 px-2'>تاریخ پایان</th>
                                    <th className='py-2.5 px-2'>توضیحات</th>
                                    <th className='py-2.5 px-2 rounded-l-lg'>عملیات</th>
                                </tr>
                            </thead>
                            <tbody className='divide-y divide-gray-100'>
                                {doctorLeaves.map(function (leave) {
                                    return (
                                        <tr key={leave.id} className='hover:bg-gray-50/50'>
                                            <td className='py-3 px-2 font-Vazirmatn-Medium'>{leave.start}</td>
                                            <td className='py-3 px-2 font-Vazirmatn-Medium'>{leave.end}</td>
                                            <td className='py-3 px-2 text-gray-600'>{leave.desc}</td>
                                            <td className='py-3 px-2'>
                                                <div className='flex items-center justify-center gap-2'>
                                                    <button className='w-7 h-7 rounded-full bg-blue-50 text-[#0066FF] hover:bg-blue-100 flex items-center justify-center cursor-pointer'>
                                                        <FaPen className='text-[11px]' />
                                                    </button>
                                                    <button className='w-7 h-7 rounded-full bg-red-50 text-red-500 hover:bg-red-100 flex items-center justify-center cursor-pointer'>
                                                        <FaTrashAlt className='text-[11px]' />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
            {/* جدول نمایش کلی برنامه کاری */}
            <div className='bg-white rounded-2xl p-5 shadow-sm border border-gray-100'>
                <div className='flex items-center gap-2 text-[15px] font-Vazirmatn-Bold text-Dark-Navy mb-4'>
                    <FaRegCalendarAlt className='text-[#0066FF] text-[18px]' />
                    <span>نمایش کلی برنامه کاری</span>
                </div>

                <div className='overflow-x-auto'>
                    <table className='w-full text-center text-[13px] border-separate border-spacing-y-2'>
                        <thead>
                            <tr className='bg-blue-50/80 text-Dark-Navy font-Vazirmatn-Bold'>
                                <th className='py-3 px-4 rounded-r-xl'>
                                    <div className='flex items-center justify-center gap-1.5'>
                                        <FaRegClock className='text-[#0066FF]' />
                                        <span>زمان</span>
                                    </div>
                                </th>
                                {weekColumns.map(function (day, idx) {
                                    let roundClass = '';
                                    if (idx === weekColumns.length - 1) {
                                        roundClass = 'rounded-l-xl';
                                    }
                                    return (
                                        <th key={idx} className={`py-3 px-4 ${roundClass}`}>
                                            {day}
                                        </th>
                                    );
                                })}
                            </tr>
                        </thead>
                        <tbody>
                            {timeSlots.map(function (slot, rowIdx) {
                                return (
                                    <tr key={rowIdx} className='bg-gray-50/40 hover:bg-gray-50 transition-colors'>
                                        <td className='py-2.5 px-4 font-Vazirmatn-Medium text-Dark-Navy bg-white border border-gray-100 rounded-r-xl whitespace-nowrap' dir="ltr">
                                            {slot}
                                        </td>
                                        {weekColumns.map(function (day, colIdx) {
                                            let borderClass = '';
                                            if (colIdx === weekColumns.length - 1) {
                                                borderClass = 'border-l rounded-l-xl';
                                            }

                                            if (day === 'جمعه') {
                                                return (
                                                    <td key={colIdx} className={`py-2 px-2 border-y border-gray-100 ${borderClass}`}>
                                                        <span className='inline-flex items-center gap-1.5 bg-slate-100 text-slate-500 text-[12px] font-Vazirmatn-Medium px-3.5 py-1 rounded-full'>
                                                            <FaMinusCircle className='text-slate-400 text-[13px]' />
                                                            <span>تعطیل</span>
                                                        </span>
                                                    </td>
                                                );
                                            } else {
                                                return (
                                                    <td key={colIdx} className={`py-2 px-2 border-y border-gray-100 ${borderClass}`}>
                                                        <span className='inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-600 text-[12px] font-Vazirmatn-Medium px-3.5 py-1 rounded-full'>
                                                            <FaCheckCircle className='text-emerald-500 text-[13px]' />
                                                            <span>موجود</span>
                                                        </span>
                                                    </td>
                                                );
                                            }
                                        })}
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

        </div>
    );
}

export default All;
