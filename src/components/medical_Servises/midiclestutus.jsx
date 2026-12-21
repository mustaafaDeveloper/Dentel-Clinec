import React from 'react'
import { FaSackDollar, FaTooth } from "react-icons/fa6";
import { IoIosCheckmarkCircle } from "react-icons/io";
import { IoDiamondSharp } from "react-icons/io5";

const Midiclestutus = () => {
    return (
        <div className='w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-1.5'>
            <div className='p-3 rounded-lg bg-WarningLight flex flex-col justify-center items-center text-center'>
                <FaTooth className='text-Info text-[22px] sm:text-[24px]' />
                <span className='w-full font-Vazirmatn-Black text-[18px] sm:text-[20px] text-center'>
                    8
                </span>
                <p className='font-Vazirmatn-SemiBold text-[12px] sm:text-[13px]'>
                    دسته بندی خدمات
                </p>
            </div>

            <div className='p-3 rounded-lg bg-InfoLight flex flex-col justify-center items-center text-center'>
                <FaSackDollar className='text-Info text-[22px] sm:text-[24px]' />
                <span className='w-full font-Vazirmatn-Black text-[18px] sm:text-[20px] text-center'>
                    32,300 AFN
                </span>
                <p className='font-Vazirmatn-SemiBold text-[12px] sm:text-[13px]'>
                    درآمد کل خدمات
                </p>
            </div>

            <div className='p-3 rounded-lg bg-SuccessLight flex flex-col justify-center items-center text-center'>
                <IoIosCheckmarkCircle className='text-Success text-[24px] sm:text-[26px]' />
                <span className='w-full font-Vazirmatn-Black text-[18px] sm:text-[20px] text-center'>
                    7
                </span>
                <p className='font-Vazirmatn-SemiBold text-[12px] sm:text-[13px]'>
                    خدمات فعال
                </p>
            </div>

            <div className='p-3 rounded-lg bg-InfoLight flex flex-col justify-center items-center text-center'>
                <IoDiamondSharp className='text-Info text-[22px] sm:text-[24px]' />
                <span className='w-full font-Vazirmatn-Black text-[18px] sm:text-[20px] text-center'>
                    8
                </span>
                <p className='font-Vazirmatn-SemiBold text-[12px] sm:text-[13px]'>
                    مجموعه خدمات
                </p>
            </div>
        </div>
    )
}

export default Midiclestutus