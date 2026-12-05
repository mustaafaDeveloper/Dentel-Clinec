import React from 'react'
import { FaCalendarAlt } from "react-icons/fa";
import { FaArrowLeft } from "react-icons/fa6";
import { GiSandsOfTime } from 'react-icons/gi';
import { BiSolidShow } from 'react-icons/bi';
import { FaCheckCircle, FaTimesCircle } from 'react-icons/fa';


const Todayappointment = () => {
    return (
        <div className='px-2 sm:pr-2 sm:pl-5 mt-1'>
            <div className='w-full rounded-xl px-3 sm:px-4 py-3 border bg-white border-InfoLight'>
                <div className='w-full flex flex-wrap items-center justify-between gap-2'>
                    <div className='flex items-center gap-2'>
                        <FaCalendarAlt className='text-Info text-[18px] sm:text-[20px]' />
                        <h2 className='font-Vazirmatn-Black text-[16px] sm:text-[18px]'>نوبت های امروز</h2>
                    </div>
                    <button className='flex items-center text-[11px] sm:text-[12px] font-Vazirmatn-SemiBold gap-1.5 sm:gap-2 text-white bg-Info rounded-lg px-2.5 sm:px-3 py-1.5 sm:py-2'> مشاهده همه <FaArrowLeft /></button>
                </div>
                <div className="w-full overflow-x-auto mt-3">
                    <table className="w-full text-center border-collapse whitespace-nowrap">
                        <thead>
                            <tr className="bg-InfoLight font-Vazirmatn-Black text-[12px] text-gray-800 border-b border-gray-200">
                                <th className="py-2 px-3 border border-gray-200">#</th>
                                <th className="py-2 px-4 border border-gray-200">بیمار</th>
                                <th className="py-2 px-4 border border-gray-200">داکتر</th>
                                <th className="py-2 px-4 border border-gray-200">ساعت نوبت</th>
                                <th className="py-2 px-4 border border-gray-200">نوع خدمات</th>
                                <th className="py-2 px-4 border border-gray-200">وضعیت</th>
                                <th className="py-2 px-4 border border-gray-200">عملیات</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="hover:bg-gray-50 transition-colors">
                                <td className="border border-gray-200 py-2 px-3 text-[13px] sm:text-[14px] font-Vazirmatn-Medium text-gray-800">1</td>
                                <td className="border border-gray-200 py-2 px-4 text-[13px] sm:text-[14px] font-Vazirmatn-Medium text-gray-800">احمد نورزی</td>
                                <td className="border border-gray-200 py-2 px-4 text-[13px] sm:text-[14px] font-Vazirmatn-Medium text-gray-800">دکتر سلیمان احمدی</td>
                                <td className="border border-gray-200 py-2 px-4 text-[13px] sm:text-[14px] font-Vazirmatn-Medium text-gray-800">09:00 صبح</td>
                                <td className="border border-gray-200 py-2 px-4 text-[12px] sm:text-[13px] font-Vazirmatn-Medium text-gray-800">معاینه عمومی</td>
                                <td className="border border-gray-200 py-2 px-4 text-[12px] sm:text-[13px] font-Vazirmatn-Medium"><span className="inline-flex justify-center gap-1.5 items-center bg-blue-50 text-blue-600 px-3 sm:px-4 py-1 rounded-full"><GiSandsOfTime /> در حال انتظار</span></td>
                                <td className="border border-gray-200 py-2 px-4 text-[12px] sm:text-[13px] font-Vazirmatn-Medium"><button type="button" className="inline-flex justify-center gap-1.5 items-center bg-blue-50 text-blue-600 hover:bg-blue-100 px-3 sm:px-4 py-1 rounded-full cursor-pointer"><BiSolidShow /> مشاهده</button></td>
                            </tr>
                            <tr className="hover:bg-gray-50 transition-colors">
                                <td className="border border-gray-200 py-2 px-3 text-[13px] sm:text-[14px] font-Vazirmatn-Medium text-gray-900">2</td>
                                <td className="border border-gray-200 py-2 px-4 text-[13px] sm:text-[14px] font-Vazirmatn-Medium text-gray-900">مریم کریمی</td>
                                <td className="border border-gray-200 py-2 px-4 text-[13px] sm:text-[14px] font-Vazirmatn-Medium text-gray-900">دکتر فاطمه رحیمی</td>
                                <td className="border border-gray-200 py-2 px-4 text-[13px] sm:text-[14px] font-Vazirmatn-Medium text-gray-900">09:30 صبح</td>
                                <td className="border border-gray-200 py-2 px-4 text-[12px] sm:text-[13px] font-Vazirmatn-Medium text-gray-900">پاک‌کردن دندان</td>
                                <td className="border border-gray-200 py-2 px-4 text-[12px] sm:text-[13px] font-Vazirmatn-Medium"><span className="inline-flex justify-center gap-1.5 items-center bg-emerald-50 text-emerald-600 px-3 sm:px-4 py-1 rounded-full"><FaCheckCircle /> تأیید شده</span></td>
                                <td className="border border-gray-200 py-2 px-4 text-[12px] sm:text-[13px] font-Vazirmatn-Medium"><button type="button" className="inline-flex justify-center gap-1.5 items-center bg-blue-50 text-blue-600 hover:bg-blue-100 px-3 sm:px-4 py-1 rounded-full cursor-pointer"><BiSolidShow /> مشاهده</button></td>
                            </tr>
                            <tr className="hover:bg-gray-50 transition-colors">
                                <td className="border border-gray-200 py-2 px-3 text-[13px] sm:text-[14px] font-Vazirmatn-Medium text-gray-800">3</td>
                                <td className="border border-gray-200 py-2 px-4 text-[13px] sm:text-[14px] font-Vazirmatn-Medium text-gray-800">علی محمدی</td>
                                <td className="border border-gray-200 py-2 px-4 text-[13px] sm:text-[14px] font-Vazirmatn-Medium text-gray-800">دکتر احمد ولی</td>
                                <td className="border border-gray-200 py-2 px-4 text-[13px] sm:text-[14px] font-Vazirmatn-Medium text-gray-800">10:00 صبح</td>
                                <td className="border border-gray-200 py-2 px-4 text-[12px] sm:text-[13px] font-Vazirmatn-Medium text-gray-800">پر کردن دندان</td>
                                <td className="border border-gray-200 py-2 px-4 text-[12px] sm:text-[13px] font-Vazirmatn-Medium"><span className="inline-flex justify-center gap-1.5 items-center bg-blue-50 text-blue-600 px-3 sm:px-4 py-1 rounded-full"><GiSandsOfTime /> در حال انتظار</span></td>
                                <td className="border border-gray-200 py-2 px-4 text-[12px] sm:text-[13px] font-Vazirmatn-Medium"><button type="button" className="inline-flex justify-center gap-1.5 items-center bg-blue-50 text-blue-600 hover:bg-blue-100 px-3 sm:px-4 py-1 rounded-full cursor-pointer"><BiSolidShow /> مشاهده</button></td>
                            </tr>
                            <tr className="hover:bg-gray-50 transition-colors">
                                <td className="border border-gray-200 py-2 px-3 text-[13px] sm:text-[14px] font-Vazirmatn-Medium text-gray-800">4</td>
                                <td className="border border-gray-200 py-2 px-4 text-[13px] sm:text-[14px] font-Vazirmatn-Medium text-gray-800">فاطمه حسینی</td>
                                <td className="border border-gray-200 py-2 px-4 text-[13px] sm:text-[14px] font-Vazirmatn-Medium text-gray-800">دکتر سلیمان احمدی</td>
                                <td className="border border-gray-200 py-2 px-4 text-[13px] sm:text-[14px] font-Vazirmatn-Medium text-gray-800">10:30 صبح</td>
                                <td className="border border-gray-200 py-2 px-4 text-[12px] sm:text-[13px] font-Vazirmatn-Medium text-gray-800">جرم‌گیری</td>
                                <td className="border border-gray-200 py-2 px-4 text-[12px] sm:text-[13px] font-Vazirmatn-Medium"><span className="inline-flex justify-center gap-1.5 items-center bg-red-50 text-red-500 px-3 sm:px-4 py-1 rounded-full"><FaTimesCircle /> لغو شده</span></td>
                                <td className="border border-gray-200 py-2 px-4 text-[12px] sm:text-[13px] font-Vazirmatn-Medium"><button type="button" className="inline-flex justify-center gap-1.5 items-center bg-blue-50 text-blue-600 hover:bg-blue-100 px-3 sm:px-4 py-1 rounded-full cursor-pointer"><BiSolidShow /> مشاهده</button></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default Todayappointment