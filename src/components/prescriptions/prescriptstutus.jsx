import React from 'react'
import { FaUsers } from "react-icons/fa";
import { IoIosCheckmarkCircle } from "react-icons/io";
import { IoDiamondSharp } from "react-icons/io5";
import { RiMedicineBottleFill } from "react-icons/ri";
import { BsCapsule } from "react-icons/bs";

const Prescriptstutus = () => {
    return (
        <div className='w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-1.5'>
            <div className='p-3 rounded-lg bg-WarningLight flex flex-col justify-center items-center text-center'>
                <RiMedicineBottleFill className='text-Info text-[23px] sm:text-[25px]' />
                <span className='w-full font-Vazirmatn-Black text-[20px] sm:text-[22px] text-center'>
                    18
                </span>
                <p className='font-Vazirmatn-SemiBold text-[12px] sm:text-[14px]'>
                    داروهای مختلف
                </p>
            </div>

            <div className='p-3 rounded-lg bg-InfoLight flex flex-col justify-center items-center text-center'>
                <FaUsers className='text-Info text-[24px] sm:text-[26px]' />
                <span className='w-full font-Vazirmatn-Black text-[20px] sm:text-[22px] text-center'>
                    35
                </span>
                <p className='font-Vazirmatn-SemiBold text-[12px] sm:text-[13px]'>
                    بیمار های دریافت کننده نسخه
                </p>
            </div>

            <div className='p-3 rounded-lg bg-SuccessLight flex flex-col justify-center items-center text-center'>
                <IoIosCheckmarkCircle className='text-Success text-[26px] sm:text-[28px]' />
                <span className='w-full font-Vazirmatn-Black text-[20px] sm:text-[22px] text-center'>
                    42
                </span>
                <p className='font-Vazirmatn-SemiBold text-[12px] sm:text-[14px]'>
                    نسخه های فعال
                </p>
            </div>

            <div className='p-3 rounded-lg bg-InfoLight flex flex-col justify-center items-center text-center'>
                <BsCapsule className='text-Info text-[24px] sm:text-[26px]' />
                <span className='w-full font-Vazirmatn-Black text-[20px] sm:text-[24px] text-center'>
                    8
                </span>
                <p className='font-Vazirmatn-SemiBold text-[12px] sm:text-[14px]'>
                    مجموعه نسخه ها
                </p>
            </div>
        </div>

    )
}

export default Prescriptstutus