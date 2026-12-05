import React from 'react'
import { FaRegCalendarAlt } from "react-icons/fa";
import doctor from '../../../assets/img/doctor.png'

const AppoientmentOfToday = () => {
    return (
        <div>
            <table className='w-fit block my-3 rounded-2xl border-2 border-Light-Blue px-3 shadow-[0px_0px_10px_var(--color-Light-Blue)]'>
                <thead className=''>
                    <tr className='py-2 flex items-center gap-2 md:text-[15px] text-[14px] text-DarkText'>
                        <FaRegCalendarAlt className='block md:text-[20px] text-[18px] text-Secondary-Blue' />
                        <h3 className='font-Vazirmatn-SemiBold'>نوبت های امروز</h3>
                        <span>-</span>
                        <p className='font-Vazirmatn-Medium'>پنجشنبه, ۲۱ عقرب ۱۴۰۵</p>
                    </tr>
                </thead>
                <tbody>
                    <tr className='border-t-2 border-t-Light-Blue flex flex-wrap items-center md:gap-12 gap-10 justify-between'>
                        <td className=' font-Vazirmatn-Medium text-Dark-Navy flex gap-3 items-center py-2'>
                            <span className='bg-Light-Blue text-[13px] md:text-[14px] rounded-[10px] px-2 py-1 content-center'>09:00</span>
                            <span className='block h-6 md:h-8 w-0.5 md:w-1 bg-Secondary-Blue rounded-full'></span>
                            <img className='object-cover md:w-8 w-7 md:h-8 h-7 rounded-[10px]' src={doctor} alt="" />
                        </td>
                        <td className='w-30'>
                            <strong className='block text-[14px] md:text-[15px] font-Vazirmatn-Regular text-Dark-Navy'>احمد محمدی</strong>
                            <p className='md:text-[12px] text-[11px] font-Vazirmatn-Regular text-Dark-Navy'>معاینه عمومی</p>
                        </td>
                        <td className=''>
                            <button className='md:w-20 w-18 block bg-SuccessLight rounded-[10px] text-Success md:text-[13px] text-[12px] font-Vazirmatn-SemiBold text-center py-1'>تایید شده</button>
                        </td>
                    </tr>
                    <tr className='border-t-2 border-t-Light-Blue flex flex-wrap items-center md:gap-12 justify-between'>
                        <td className=' font-Vazirmatn-Medium text-Dark-Navy flex gap-3 items-center py-2'>
                            <span className='bg-Light-Blue text-[13px] md:text-[14px] rounded-[10px] px-2 py-1 content-center'>09:00</span>
                            <span className='block h-6 md:h-8 w-0.5 md:w-1 bg-Secondary-Blue rounded-full'></span>
                            <img className='object-cover md:w-8 w-7 md:h-8 h-7 rounded-[10px]' src={doctor} alt="" />
                        </td>
                        <td className='w-30'>
                            <strong className='block text-[14px] md:text-[15px] font-Vazirmatn-Regular text-Dark-Navy'>احمد محمدی</strong>
                            <p className='md:text-[12px] text-[11px] font-Vazirmatn-Regular text-Dark-Navy'>معاینه عمومی</p>
                        </td>
                        <td className=''>
                            <button className='md:w-20 w-18 block bg-InfoLight rounded-[10px] text-Info md:text-[13px] text-[12px] font-Vazirmatn-SemiBold text-center py-1'>در حال انتظار</button>
                        </td>
                    </tr>
                    <tr className='border-t-2 border-t-Light-Blue flex flex-wrap items-center md:gap-12 justify-between'>
                        <td className=' font-Vazirmatn-Medium text-Dark-Navy flex gap-3 items-center py-2'>
                            <span className='bg-Light-Blue text-[13px] md:text-[14px] rounded-[10px] px-2 py-1 content-center'>09:00</span>
                            <span className='block h-6 md:h-8 w-0.5 md:w-1 bg-Secondary-Blue rounded-full'></span>
                            <img className='object-cover md:w-8 w-7 md:h-8 h-7 rounded-[10px]' src={doctor} alt="" />
                        </td>
                        <td className='w-30'>
                            <strong className='block text-[14px] md:text-[15px] font-Vazirmatn-Regular text-Dark-Navy'>احمد محمدی</strong>
                            <p className='md:text-[12px] text-[11px] font-Vazirmatn-Regular text-Dark-Navy'>معاینه عمومی</p>
                        </td>
                        <td className=''>
                            <button className='md:w-20 w-18 block bg-WarningLight rounded-[10px] text-Warning md:text-[13px] text-[12px] font-Vazirmatn-SemiBold text-center py-1'>درمان شده</button>
                        </td>
                    </tr>
                    <tr className='border-t-2 border-t-Light-Blue flex flex-wrap items-center md:gap-12 justify-between'>
                        <td className=' font-Vazirmatn-Medium text-Dark-Navy flex gap-3 items-center py-2'>
                            <span className='bg-Light-Blue text-[13px] md:text-[14px] rounded-[10px] px-2 py-1 content-center'>09:00</span>
                            <span className='block h-6 md:h-8 w-0.5 md:w-1 bg-Secondary-Blue rounded-full'></span>
                            <img className='object-cover md:w-8 w-7 md:h-8 h-7 rounded-[10px]' src={doctor} alt="" />
                        </td>
                        <td className='w-30'>
                            <strong className='block text-[14px] md:text-[15px] font-Vazirmatn-Regular text-Dark-Navy'>احمد محمدی</strong>
                            <p className='md:text-[12px] text-[11px] font-Vazirmatn-Regular text-Dark-Navy'>معاینه عمومی</p>
                        </td>
                        <td className=''>
                            <button className='md:w-20 w-18 block bg-PurpleLight rounded-[10px] text-Purple md:text-[13px] text-[12px] font-Vazirmatn-SemiBold text-center py-1'>لغوه شده</button>
                        </td>
                    </tr>
                    <tr className='border-t-2 border-t-Light-Blue flex flex-wrap items-center md:gap-12 justify-between'>
                        <td className=' font-Vazirmatn-Medium text-Dark-Navy flex gap-3 items-center py-2'>
                            <span className='bg-Light-Blue text-[13px] md:text-[14px] rounded-[10px] px-2 py-1 content-center'>09:00</span>
                            <span className='block h-6 md:h-8 w-0.5 md:w-1 bg-Secondary-Blue rounded-full'></span>
                            <img className='object-cover md:w-8 w-7 md:h-8 h-7 rounded-[10px]' src={doctor} alt="" />
                        </td>
                        <td className='w-30'>
                            <strong className='block text-[14px] md:text-[15px] font-Vazirmatn-Regular text-Dark-Navy'>احمد محمدی</strong>
                            <p className='md:text-[12px] text-[11px] font-Vazirmatn-Regular text-Dark-Navy'>معاینه عمومی</p>
                        </td>
                        <td className=''>
                            <button className='md:w-20 w-18 block bg-SuccessLight rounded-[10px] text-Success md:text-[13px] text-[12px] font-Vazirmatn-SemiBold text-center py-1'>تایید شده</button>
                        </td>
                    </tr>

                </tbody>
            </table>
        </div>
    )
}

export default AppoientmentOfToday