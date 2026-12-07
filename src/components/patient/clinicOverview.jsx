import React from 'react'
import { FaArrowUp, FaTooth, FaUsers } from 'react-icons/fa'
import { HiOutlineUserPlus } from 'react-icons/hi2'
import { IoMdCheckboxOutline } from 'react-icons/io'
import { IoBanOutline, IoBarChart } from 'react-icons/io5'
import { LuPanelBottom } from 'react-icons/lu'
import { MdOutlineDateRange, MdOutlineSignalCellularAlt } from 'react-icons/md'
import { SlCalender } from 'react-icons/sl'

const ClinicOverview = () => {
    return (
        <section className='w-full bg-slate-50 grid grid-cols-12 lg:mt-2'>

            <div className='col-span-12 lg:col-span-8 bg-white rounded-2xl border border-Light-Blue flex flex-wrap p-1 items-center'>
                <h3 className='flex gap-3 mt-2 mr-3 font-Vazirmatn-Bold text-SecondaryText'>
                    <IoBarChart className='text-2xl text-Secondary-Blue' /> آمار کلینیک
                </h3>

                <div className='w-full  flex gap-2 items-center'>
                    {/* بخش امار کلی */}
                    <div className="w-full flex flex-col xl:flex-row items-center justify-between gap-4">
                        {/* بخش اول آمار کلی */}
                        <div className="w-full sm:w-auto xl:w-70 h-auto sm:h-48 py-2 flex flex-wrap sm:flex-nowrap gap-6 sm:gap-8 justify-center items-center">
                            {/* بخش دکمه های فعال غیرفعال */}
                            <div className="flex flex-row sm:flex-col gap-4 sm:gap-3">
                                <div className="flex items-center gap-2 text-sm font-Vazirmatn-Bold text-slate-800">
                                    <span className="w-2.5 h-2.5 rounded-full bg-blue-600"></span>
                                    <span>فعال</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm font-Vazirmatn-Bold text-slate-800">
                                    <span className="w-2.5 h-2.5 rounded-full bg-slate-200"></span>
                                    <span>غیرفعال</span>
                                </div>
                            </div>
                            {/* بخش دایگارام  */}
                            <div
                                className="relative w-32 h-32 sm:w-36 sm:h-36 rounded-full flex items-center justify-center shrink-0"
                                style={{
                                    background: 'conic-gradient(from 0deg, #1877f2 0% 75%, #e2e8f0 75% 100%)',
                                }}
                            >
                                <div className="w-20 h-20 sm:w-24 sm:h-24 bg-white rounded-full flex flex-col items-center justify-center text-center">
                                    <span className="text-lg sm:text-xl font-extrabold text-slate-900 leading-tight" dir="ltr">
                                        75%
                                    </span>
                                    <span className="text-[11px] font-semibold text-slate-700 mt-0.5">
                                        بیماران فعال
                                    </span>
                                </div>
                            </div>
                        </div>
                        {/* بخش دوم آمار کلی */}
                        <div className="w-full xl:w-110 gap-2 grid grid-cols-1 sm:grid-cols-3 xl:flex justify-center items-center">
                            {/* نوبت های امروز */}
                            <div dir="rtl" className="flex flex-col items-center justify-center w-full xl:w-33 h-33 p-4 xl:p-6 bg-cyan-50 rounded-2xl shadow-sm">
                                <div className="mb-1 text-blue-600 text-2xl">
                                    <MdOutlineDateRange />
                                </div>

                                <span className="text-2xl font-Vazirmatn-Bold text-slate-900 tracking-tight">
                                    320
                                </span>

                                <p className="mt-1 text-sm font-Vazirmatn-Medium text-slate-700 whitespace-nowrap">
                                    نوبت‌های امروز
                                </p>

                                <div className="flex items-center gap-1 mt-3 xl:mt-4 text-sm font-bold text-emerald-600">
                                    <FaArrowUp />
                                    <span dir="ltr">+15%</span>
                                </div>
                            </div>
                            {/* بیماران فعال */}
                            <div dir="rtl" className="flex flex-col items-center justify-center w-full xl:w-33 h-33 p-4 xl:p-6 bg-green-100 rounded-2xl shadow-sm">
                                <div className="mb-1 text-2xl text-green-600">
                                    <FaUsers />
                                </div>

                                <span className="text-2xl font-Vazirmatn-Bold text-slate-900 tracking-tight">
                                    980
                                </span>

                                <p className="mt-1 text-sm font-Vazirmatn-Medium text-slate-700 whitespace-nowrap">
                                    بیماران فعال
                                </p>

                                <div className="flex items-center gap-1 mt-3 xl:mt-4 text-sm font-bold text-emerald-600">
                                    <FaArrowUp />
                                    <span dir="ltr">+8%</span>
                                </div>
                            </div>
                            {/* مجموعه مراجعه */}
                            <div dir="rtl" className="flex flex-col items-center justify-center w-full xl:w-33 h-33 p-4 xl:p-6 bg-purple-50 rounded-2xl shadow-sm">
                                <div className="mb-1 text-2xl text-purple-600">
                                    <FaTooth />
                                </div>
                                <span className="text-2xl font-Vazirmatn-Bold text-slate-900 tracking-tight">
                                    1,280
                                </span>
                                <p className="mt-1 text-sm font-Vazirmatn-Medium text-slate-700 whitespace-nowrap">
                                    مجموع مراجع
                                </p>
                                <div className="flex items-center gap-1 mt-3 xl:mt-4 text-sm font-bold text-purple-600">
                                    <FaArrowUp />
                                    <span dir="ltr">+10%</span>
                                </div>
                            </div>

                        </div>
                    </div>

                </div>
            </div>
            {/* بخش فعالیت های اخیر */}
            <div dir="rtl" class="col-span-12 lg:col-span-4 mt-2 lg:mt-0 mr-2 bg-white rounded-2xl border border-Light-Blue flex flex-wrap p-4 items-center">
                <div class="w-full flex items-center gap-2 mb-3">
                    <MdOutlineSignalCellularAlt />
                    <h2 class="text-base font-Vazirmatn-Bold text-gray-800">فعالیت‌های اخیر</h2>
                </div>

                <div class="w-full divide-y divide-gray-100">
                    {/* ثبت بیمار جدید */}
                    <div class="flex items-center justify-between py-2.5">
                        <div class="flex items-center gap-3">
                            <div class="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                                <HiOutlineUserPlus />
                            </div>
                            <span class="text-sm font-Vazirmatn-Medium text-gray-800">ثبت بیمار جدید: فاطمه کریمی</span>
                        </div>
                        <span class="text-xs text-gray-400">2 دقیقه قبل</span>
                    </div>
                    {/* ثبت نوبت جدید */}
                    <div class="flex items-center justify-between py-2.5">
                        <div class="flex items-center gap-3">
                            <div class="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                                <SlCalender />
                            </div>
                            <span class="text-sm font-Vazirmatn-Medium text-gray-800">ثبت نوبت جدید برای احمد محمدی</span>
                        </div>
                        <span class="text-xs text-gray-400">5 دقیقه قبل</span>
                    </div>
                    {/* پرداخت */}
                    <div class="flex items-center justify-between py-2.5">
                        <div class="flex items-center gap-3">
                            <div class="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                                <LuPanelBottom />
                            </div>
                            <span class="text-sm font-Vazirmatn-Medium text-gray-800">پرداخت توسط محمد رحیمی: 500 AFN</span>
                        </div>
                        <span class="text-xs text-gray-400">10 دقیقه قبل</span>
                    </div>
                    {/* تکمیل درمان */}
                    <div class="flex items-center justify-between py-2.5">
                        <div class="flex items-center gap-3">
                            <div class="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                                <IoMdCheckboxOutline />
                            </div>
                            <span class="text-sm font-Vazirmatn-Medium text-gray-800">تکمیل درمان: سارا احمدی</span>
                        </div>
                        <span class="text-xs text-gray-400">1 ساعت قبل</span>
                    </div>
                    {/* غیرفعال شدن پرونده */}
                    <div class="flex items-center justify-between py-2.5">
                        <div class="flex items-center gap-3">
                            <div class="w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center shrink-0">
                                <IoBanOutline />
                            </div>
                            <span class="text-sm font-Vazirmatn-Medium text-gray-800">غیرفعال شدن پرونده: عبدالرحمن صالح</span>
                        </div>
                        <span class="text-xs text-gray-400">2 ساعت قبل</span>
                    </div>

                </div>
            </div>



        </section>
    )
}

export default ClinicOverview
