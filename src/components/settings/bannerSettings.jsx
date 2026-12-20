import React from 'react'
import { IoMdSettings } from "react-icons/io";

const BannerSettings = () => {
    return (
        <div>
            <div className='flex flex-wrap xl:justify-between gap-0.5 justify-center'>
                <button className='w-35 h-10.5 justify-center flex items-center bg-Secondary-Blue rounded-[10px] font-Vazirmatn-Regular text-white py-2.5 gap-2'>
                    <IoMdSettings className='text-[21px]' />
                    <span className='text-[14px]'>اطلاعات کلینیک</span>
                </button>
                <button className='w-34 h-10.5 justify-center flex items-center border-2 border-Light-Blue rounded-[10px] font-Vazirmatn-Regular text-Dark-Navy  py-2.5'>
                    <span className='text-[14px]'>لوگو و تماس</span>
                </button>
                <button className='w-34 h-10.5 justify-center flex items-center border-2 border-Light-Blue rounded-[10px] font-Vazirmatn-Regular text-Dark-Navy  py-2.5'>
                    <span className='text-[14px]'>واحد پول و زبان</span>
                </button>
                <button className='w-34 h-10.5 justify-center flex items-center border-2 border-Light-Blue rounded-[10px] font-Vazirmatn-Regular text-Dark-Navy  py-2.5'>
                    <span className='text-[14px]'>تنظیمات نوبت دهی</span>
                </button>
                <button className='w-34 h-10.5 justify-center flex items-center border-2 border-Light-Blue rounded-[10px] font-Vazirmatn-Regular text-Dark-Navy  py-2.5'>
                    <span className='text-[14px]'>تنظیمات شماره ها</span>
                </button>
                <button className='w-34 h-10.5 justify-center flex items-center border-2 border-Light-Blue rounded-[10px] font-Vazirmatn-Regular text-Dark-Navy  py-2.5'>
                    <span className='text-[14px]'>خدمات و تخفیف</span>
                </button>
                <button className='w-34 h-10.5 justify-center flex items-center border-2 border-Light-Blue rounded-[10px] font-Vazirmatn-Regular text-Dark-Navy  py-2.5'>
                    <span className='text-[14px]'>چاپ و پرداخت</span>
                </button>
            </div>
        </div>
    )
}

export default BannerSettings